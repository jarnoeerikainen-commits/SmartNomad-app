// ═══════════════════════════════════════════════════════════════
// Tax-Day Calculator Engine — strict, by-the-book.
// ───────────────────────────────────────────────────────────────
// For every supported country we apply the *jurisdiction's own*
// partial-day rule. We never invent a number; we either:
//   (a) compute it from rules in taxResidencyRules.ts, or
//   (b) return { error, source } so the UI can show the user the
//       authoritative URL and stop.
// ═══════════════════════════════════════════════════════════════

import {
  TaxResidencyRule,
  getTaxRule,
  isSourceStale,
} from '@/data/taxResidencyRules';

export interface Trip {
  countryCode: string;  // ISO-2; use 'SCHENGEN' for Schengen aggregate
  arrival: string;      // ISO date YYYY-MM-DD (or full ISO timestamp)
  departure: string;    // ISO date YYYY-MM-DD (or full ISO timestamp)
  exceptional?: boolean; // unable to leave (medical / force majeure)
}

export interface DayCountResult {
  countryCode: string;
  daysCounted: number;
  thresholdDays: number;
  windowDescription: string;
  /** Day-count indicator only; other residence tests and exemptions still apply. */
  isResident: boolean;
  isOverThreshold: boolean;
  daysRemaining: number;
  sptWeighted?: number; // US Substantial Presence Test
  rule: TaxResidencyRule;
  warnings: string[];
  computedAt: string;
  sourceUrl: string;
  sourceLanguage: string;
  sourceStale: boolean;
}

const MS_PER_DAY = 86_400_000;

function toDateOnly(iso: string): Date {
  // Preserve the supplied local civil date, not the timestamp's UTC conversion.
  const match = /^(\d{4})-(\d{2})-(\d{2})(?:T.*)?$/.exec(iso);
  if (!match) throw new RangeError(`Invalid date: ${iso}`);
  const [year, month, day] = match.slice(1).map(Number);
  const d = new Date(Date.UTC(year, month - 1, day));
  if (d.getUTCFullYear() !== year || d.getUTCMonth() !== month - 1 || d.getUTCDate() !== day ||
      (iso.includes('T') && Number.isNaN(new Date(iso).getTime()))) throw new RangeError(`Invalid date: ${iso}`);
  return d;
}

function daysBetween(a: Date, b: Date): number {
  return Math.round((b.getTime() - a.getTime()) / MS_PER_DAY);
}

/**
 * Count days for a single trip according to a country's partial-day rule.
 * Returns 0 for invalid (departure before arrival) so the caller decides.
 */
export function daysForTrip(trip: Trip, rule: TaxResidencyRule): number {
  const arr = toDateOnly(trip.arrival);
  const dep = toDateOnly(trip.departure);
  if (dep < arr) return 0;
  if (trip.exceptional) {
    if (rule.countryCode !== 'GB') throw new Error('Exceptional-day exclusion needs jurisdiction-specific professional review.');
    return Math.max(0, daysForTrip({ ...trip, exceptional: false }, rule) - 60);
  }

  const total = daysBetween(arr, dep) + 1; // inclusive
  if (total <= 0) return 0;

  switch (rule.partialDayRule) {
    case 'twenty-four-hour':
      // Only full 24h periods count → subtract both ends
      return Math.max(0, total - 2);
    case 'midnight-rule':
      // Present at midnight = a day. The day of departure you are NOT
      // present at midnight in the country, so exclude departure.
      return Math.max(0, total - 1);
    case 'arrival-excluded':
      return Math.max(0, total - 1);
    case 'departure-excluded':
      return Math.max(0, total - 1);
    case 'any-presence-counts':
    default:
      return total;
  }
}

/**
 * Sum days for an array of trips, respecting per-country rules and
 * rolling windows (Schengen 90/180, Portugal 12-month, etc.).
 *
 * @param trips      The user's trip history (any country mix).
 * @param countryCode The country to evaluate.
 * @param asOf       Evaluation date (defaults to today). Used for rolling windows.
 */
export function calculateTaxDays(
  trips: Trip[],
  countryCode: string,
  asOf: Date = new Date(),
): DayCountResult {
  const rule = getTaxRule(countryCode);
  if (!rule) {
    throw new Error(
      `No verified rule for ${countryCode}. Refusing to invent a calculation. ` +
      `Add the country to taxResidencyRules.ts with an official source.`,
    );
  }

  const warnings: string[] = [];
  if (isSourceStale(rule)) {
    warnings.push(
      `Source last verified ${rule.lastVerified}; rules may have changed — re-check ${rule.source} before relying on this.`,
    );
  }

  // Filter trips to the country and to the relevant window.
  const countryTrips = trips.filter(
    (t) => getTaxRule(t.countryCode)?.countryCode === rule.countryCode,
  );

  const asOfUtc = toDateOnly(asOf.toISOString());
  let windowStart: Date;
  let windowDescription: string;

  if (rule.rollingWindowDays) {
    windowStart = new Date(asOfUtc.getTime() - (rule.rollingWindowDays - 1) * MS_PER_DAY);
    windowDescription = `Rolling ${rule.rollingWindowDays}-day window ending ${asOfUtc.toISOString().slice(0, 10)}`;
  } else if (rule.taxYear === 'calendar') {
    windowStart = new Date(Date.UTC(asOfUtc.getUTCFullYear(), 0, 1));
    windowDescription = `Calendar year ${asOfUtc.getUTCFullYear()}`;
  } else if (rule.taxYear === 'apr-apr') {
    const y = asOfUtc.getUTCMonth() < 3 || (asOfUtc.getUTCMonth() === 3 && asOfUtc.getUTCDate() < 6)
      ? asOfUtc.getUTCFullYear() - 1
      : asOfUtc.getUTCFullYear();
    windowStart = new Date(Date.UTC(y, 3, 6));
    windowDescription = `UK tax year 6 Apr ${y} – 5 Apr ${y + 1}`;
  } else {
    // jul-jun (AU)
    const y = asOfUtc.getUTCMonth() < 6
      ? asOfUtc.getUTCFullYear() - 1
      : asOfUtc.getUTCFullYear();
    windowStart = new Date(Date.UTC(y, 6, 1));
    windowDescription = `Income year 1 Jul ${y} – 30 Jun ${y + 1}`;
  }

  // Form a union of counted civil days BEFORE clipping to a window. Clipping a
  // midnight-rule trip first would incorrectly drop a still-present as-of day.
  const counted = new Set<number>();
  const exceptional = new Set<number>();
  for (const trip of countryTrips) {
    const arr = toDateOnly(trip.arrival).getTime();
    const dep = toDateOnly(trip.departure).getTime();
    if (dep < arr) throw new RangeError('Departure must not precede arrival.');
    if (trip.exceptional && rule.countryCode !== 'GB') throw new Error('Exceptional-day exclusion needs professional review.');
    let first = arr;
    let last = dep;
    if (rule.partialDayRule === 'midnight-rule' || rule.partialDayRule === 'departure-excluded') last -= MS_PER_DAY;
    if (rule.partialDayRule === 'arrival-excluded') first += MS_PER_DAY;
    if (rule.partialDayRule === 'twenty-four-hour') throw new Error('Exact arrival/departure times required for 24-hour rules.');
    // Bound iteration to the current reporting window plus SPT lookback.
    const earliest = rule.hasSubstantialPresence ? Date.UTC(asOfUtc.getUTCFullYear() - 2, 0, 1) : windowStart.getTime();
    for (let day = Math.max(first, earliest); day <= Math.min(last, asOfUtc.getTime()); day += MS_PER_DAY) {
      counted.add(day);
      if (trip.exceptional) exceptional.add(day);
    }
  }
  if (exceptional.size) {
    warnings.push('UK exceptional circumstances require evidence; at most 60 days excluded in this tax year. Other SRT tests may still count them.');
    [...exceptional].sort((a, b) => a - b).filter(day => day >= windowStart.getTime()).slice(0, 60).forEach(day => counted.delete(day));
  }
  const daysCounted = [...counted].filter(day => day >= windowStart.getTime()).length;
  // Substantial Presence Test (US)
  let sptWeighted: number | undefined;
  if (rule.hasSubstantialPresence && rule.spt) {
    const yr = asOfUtc.getUTCFullYear();
    const dayInYear = (y: number) => [...counted].filter(day => new Date(day).getUTCFullYear() === y).length;
    const cur = dayInYear(yr);
    const prior = dayInYear(yr - 1);
    const pp = dayInYear(yr - 2);
    sptWeighted = cur * rule.spt.current + prior * rule.spt.prior + pp * rule.spt.priorPrior;
    if (cur < 31) {
      warnings.push('SPT: <31 days in current year → cannot meet SPT regardless of weighted total (IRS §7701(b)(3)(A)(i)).');
    }
  }

  const effective = sptWeighted ?? daysCounted;
  const isOver = effective >= rule.threshold && (!rule.hasSubstantialPresence || daysCounted >= 31);
  warnings.push('Day counts alone do not determine tax residency. Home, ties, treaties, exemptions and other legal tests require review.');

  return {
    countryCode: rule.countryCode,
    daysCounted,
    thresholdDays: rule.threshold,
    windowDescription,
    isResident: isOver,
    isOverThreshold: isOver,
    daysRemaining: Math.max(0, rule.threshold - Math.floor(effective)),
    sptWeighted,
    rule,
    warnings,
    computedAt: new Date().toISOString(),
    sourceUrl: rule.source,
    sourceLanguage: rule.sourceLanguage,
    sourceStale: isSourceStale(rule),
  };
}
