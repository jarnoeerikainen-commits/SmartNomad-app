import { getTaxRule } from '@/data/taxResidencyRules';
import { calculateTaxDays, daysForTrip, type Trip } from '@/utils/taxDayCalculator';

export function taxTripImpact(actual: Trip[], visit: Trip) {
  const rule = getTaxRule(visit.countryCode);
  if (!rule) throw new Error('Select a supported destination country.');
  daysForTrip(visit, rule);
  if (visit.departure < visit.arrival) throw new Error('Departure must not precede arrival.');
  const start = new Date(`${visit.arrival.slice(0, 10)}T00:00:00Z`);
  const end = new Date(`${visit.departure.slice(0, 10)}T00:00:00Z`);
  if (end.getUTCFullYear() - start.getUTCFullYear() > 5) throw new Error('Review trips up to five years at a time.');
  const evaluations: Date[] = [];
  for (let year = start.getUTCFullYear(); year <= end.getUTCFullYear() + 1; year++) {
    const boundary = rule.taxYear === 'apr-apr' ? Date.UTC(year, 3, 6) : rule.taxYear === 'jul-jun' ? Date.UTC(year, 6, 1) : Date.UTC(year, 0, 1);
    const last = new Date(boundary - 86400000);
    if (last >= start && last < end) evaluations.push(last);
  }
  evaluations.push(end);
  return evaluations.map(asOf => ({ base: calculateTaxDays(actual, visit.countryCode, asOf), projected: calculateTaxDays([...actual, visit], visit.countryCode, asOf) }));
}
