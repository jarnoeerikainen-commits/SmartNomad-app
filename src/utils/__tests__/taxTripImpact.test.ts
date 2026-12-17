import { describe, it, expect } from 'vitest';
import { taxTripImpact } from '../taxTripImpact';
describe('trip impact across reporting years', () => {
  it('reports both arrival-year threshold crossing and departure-year counts', () => {
    const results = taxTripImpact([{ countryCode: 'CA', arrival: '2026-01-01', departure: '2026-06-30' }], { countryCode: 'CA', arrival: '2026-12-20', departure: '2027-01-10' });
    expect(results).toHaveLength(2);
    expect(results[0].projected.daysCounted).toBe(193);
    expect(results[0].projected.isOverThreshold).toBe(true);
    expect(results[0].projected.windowDescription).toContain('2026');
    expect(results[1].projected.daysCounted).toBe(10);
  });
  it('handles UK non-calendar tax-year boundaries', () => {
    const results = taxTripImpact([], { countryCode: 'GB', arrival: '2026-04-01', departure: '2026-04-10' });
    expect(results.map(r => r.projected.daysCounted)).toEqual([5, 4]);
  });
});
