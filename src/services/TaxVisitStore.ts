import { decryptJson, encryptJson } from '@/utils/secureStorage';
import { daysForTrip, type Trip } from '@/utils/taxDayCalculator';
import { getTaxRule } from '@/data/taxResidencyRules';

export interface TaxVisit extends Trip {
  id: string;
  provenance: 'manual' | 'demo-plan';
  bookingId?: string;
}
const KEY = 'supernomad_tax_visits_encrypted_v1';
export const TAX_VISITS_CHANGED = 'supernomad:tax-visits-changed';
function validate(value: TaxVisit): void {
  const rule = getTaxRule(value.countryCode);
  if (!rule || !value.id || !['manual', 'demo-plan'].includes(value.provenance)) throw new Error('Invalid visit or unsupported country rule.');
  daysForTrip(value, rule);
  if (value.departure.slice(0, 10) < value.arrival.slice(0, 10)) throw new Error('Departure must not precede arrival.');
  if (value.provenance === 'manual' && value.departure.slice(0, 10) > new Date().toISOString().slice(0, 10)) throw new Error('Future travel cannot be recorded as actual presence.');
}
// Serialize writes so simultaneous approval actions cannot overwrite records.
let pending: Promise<void> = Promise.resolve();
export const TaxVisitStore = {
  async read(): Promise<TaxVisit[]> {
    const raw = await decryptJson<unknown>(localStorage.getItem(KEY));
    if (!Array.isArray(raw)) return [];
    return raw.filter((value): value is TaxVisit => { try { validate(value); return true; } catch { return false; } });
  },
  async save(visit: TaxVisit): Promise<void> {
    validate(visit);
    const write = pending.catch(() => {}).then(async () => {
      const records = (await this.read()).filter(record => record.id !== visit.id);
      const encrypted = await encryptJson([...records, visit]);
      if (JSON.parse(encrypted).v !== 1) throw new Error('Secure storage unavailable. Nothing was saved.');
      localStorage.setItem(KEY, encrypted);
      window.dispatchEvent(new CustomEvent(TAX_VISITS_CHANGED));
    });
    pending = write;
    return write;
  },
};
