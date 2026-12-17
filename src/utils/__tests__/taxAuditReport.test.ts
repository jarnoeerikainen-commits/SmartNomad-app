import { describe, it, expect } from 'vitest';
import { buildTaxAuditReport, csvCell, reportCsv } from '../taxAuditReport';
describe('tax audit evidence', () => {
  it('excludes simulated visits from actual counts and retains provenance', () => {
    const report = buildTaxAuditReport([], [
      { id: 'actual', countryCode: 'US', arrival: '2026-01-01', departure: '2026-01-05', provenance: 'manual' },
      { id: 'demo', countryCode: 'US', arrival: '2026-01-06', departure: '2026-01-20', provenance: 'demo-plan' },
    ], new Date('2026-01-31'));
    expect(report.countries[0].actualVisitDays).toBe(5);
    expect(report.visits[1].provenance).toBe('demo-plan');
    expect(report.countries[0].source).toContain('irs.gov');
    expect(reportCsv(report)).toContain('demo-plan');
  });
  it('escapes CSV and neutralizes spreadsheet formulas', () => {
    expect(csvCell('=HYPERLINK("evil")')).toBe('"\'=HYPERLINK(""evil"")"');
    expect(csvCell('a,"b"')).toBe('"a,""b"""');
  });
  it('keeps empty reports empty rather than making up evidence', () => {
    const report = buildTaxAuditReport([], []);
    expect(report.countries).toEqual([]);
    expect(report.visits).toEqual([]);
  });
});
