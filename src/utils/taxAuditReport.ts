import type { Country } from '@/types/country';
import type { TaxVisit } from '@/services/TaxVisitStore';
import { getTaxRule } from '@/data/taxResidencyRules';
import { calculateTaxDays } from '@/utils/taxDayCalculator';

export function buildTaxAuditReport(countries: Country[], visits: TaxVisit[], asOf = new Date()) {
  const actual = visits.filter(visit => visit.provenance === 'manual');
  const codes = [...new Set([...countries.map(c => c.code), ...visits.map(v => v.countryCode)])];
  return {
    title: 'SuperNomad tax day evidence summary',
    generatedAt: asOf.toISOString(),
    limitation: 'User-recorded data, not verified border evidence, tax advice, a legal opinion or certified residency. Demo plans are excluded from actual day counts. No supporting documents are fabricated. The rule summaries are dated and may be stale.',
    countries: codes.map(code => {
      const country = countries.find(c => c.code === code);
      const rule = getTaxRule(code);
      const result = rule ? calculateTaxDays(actual, code, asOf) : null;
      return {
        country: country?.name || rule?.countryName || code,
        code,
        recordedDashboardDays: country?.yearlyDaysSpent ?? null,
        actualVisitDays: result?.daysCounted ?? null,
        dayCountIndicator: result ? result.isOverThreshold ? 'Day-count threshold reached; review other tests' : 'Below selected day-count threshold; other tests may apply' : 'No supported rule; no calculation',
        source: rule?.source || 'No supported source in the rule registry',
        sourceReviewed: rule?.lastVerified || '',
        warnings: result?.warnings.join(' ') || 'Professional verification needed',
      };
    }),
    visits: visits.map(visit => ({ id: visit.id, bookingId: visit.bookingId || '', countryCode: visit.countryCode, arrival: visit.arrival, departure: visit.departure, provenance: visit.provenance })),
  };
}
export function csvCell(value: unknown): string {
  const text = String(value ?? '');
  // Neutralize spreadsheet formula injection as well as CSV quotes/newlines.
  const safe = /^[\s]*[=+@-]/.test(text) ? `'${text}` : text;
  return `"${safe.replace(/"/g, '""')}"`;
}
export function reportCsv(report: ReturnType<typeof buildTaxAuditReport>): string {
  const keys = ['country', 'code', 'recordedDashboardDays', 'actualVisitDays', 'dayCountIndicator', 'source', 'sourceReviewed', 'warnings'] as const;
  const visits = ['id', 'bookingId', 'countryCode', 'arrival', 'departure', 'provenance'] as const;
  return [csvCell(report.title), csvCell(report.limitation), keys.map(csvCell).join(','), ...report.countries.map(row => keys.map(key => csvCell(row[key])).join(',')), '', visits.map(csvCell).join(','), ...report.visits.map(row => visits.map(key => csvCell(row[key])).join(','))].join('\r\n');
}

/** Built-in PDF fonts cannot encode arbitrary Unicode; preserve originals in JSON. */
export function pdfReportText(value: string): string {
  const replacements: Record<string, string> = { '→': '->', '≥': '>=', '≤': '<=', '–': '-', '—': '-', '’': "'", '“': '"', '”': '"' };
  return [...value.normalize('NFKD')].map(char => replacements[char] ?? (char.codePointAt(0)! >= 0x300 && char.codePointAt(0)! <= 0x36f ? '' : char.codePointAt(0)! <= 255 ? char : '?')).join('');
}
