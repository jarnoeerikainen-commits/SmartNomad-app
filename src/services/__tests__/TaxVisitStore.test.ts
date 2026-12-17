import { beforeEach, describe, expect, it } from 'vitest';
import { webcrypto } from 'node:crypto';
import { TaxVisitStore } from '../TaxVisitStore';
Object.defineProperty(globalThis, 'crypto', { value: webcrypto, configurable: true });
const actual = { id: 'visit-1', countryCode: 'US', arrival: '2026-01-01', departure: '2026-01-05', provenance: 'manual' as const };
describe('TaxVisitStore', () => {
  beforeEach(() => localStorage.clear());
  it('encrypts actual visits and keeps demo plans separately labeled', async () => {
    await TaxVisitStore.save(actual);
    await TaxVisitStore.save({ ...actual, id: 'demo', provenance: 'demo-plan', bookingId: 'SN-DEMO' });
    expect(await TaxVisitStore.read()).toHaveLength(2);
    expect(localStorage.getItem('supernomad_tax_visits_encrypted_v1')).not.toContain('2026-01-01');
    expect((await TaxVisitStore.read()).filter(v => v.provenance === 'manual')).toHaveLength(1);
  });
  it('rejects impossible, reversed, unsupported and future actual dates', async () => {
    await expect(TaxVisitStore.save({ ...actual, arrival: '2026-02-30' })).rejects.toThrow();
    await expect(TaxVisitStore.save({ ...actual, departure: '2025-01-01' })).rejects.toThrow();
    await expect(TaxVisitStore.save({ ...actual, countryCode: 'XX' })).rejects.toThrow();
    await expect(TaxVisitStore.save({ ...actual, departure: '2099-01-01' })).rejects.toThrow();
    expect(await TaxVisitStore.read()).toEqual([]);
  });
  it('serializes concurrent saves and replaces identical references', async () => {
    await Promise.all([TaxVisitStore.save(actual), TaxVisitStore.save({ ...actual, id: 'other' })]);
    expect(await TaxVisitStore.read()).toHaveLength(2);
    await TaxVisitStore.save({ ...actual, departure: '2026-01-06' });
    expect(await TaxVisitStore.read()).toHaveLength(2);
    expect((await TaxVisitStore.read()).find(v => v.id === actual.id)?.departure).toBe('2026-01-06');
  });
});
