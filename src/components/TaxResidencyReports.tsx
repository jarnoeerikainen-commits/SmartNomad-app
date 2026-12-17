import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import SourceOfTruthChip from '@/components/SourceOfTruthChip';
import type { Country } from '@/types/country';
import { TaxVisitStore } from '@/services/TaxVisitStore';
import { buildTaxAuditReport, reportCsv, pdfReportText } from '@/utils/taxAuditReport';

function download(content: BlobPart, type: string, name: string) {
  const url = URL.createObjectURL(new Blob([content], { type }));
  const link = document.createElement('a');
  link.href = url;
  link.download = name;
  document.body.appendChild(link);
  link.click();
  link.remove();
  // Give the browser time to start reading before reclaiming the object URL.
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
export default function TaxResidencyReports({ countries }: { countries: Country[] }) {
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  async function exportReport(format: 'pdf' | 'csv' | 'xlsx' | 'json') {
    setBusy(true);
    try {
      const report = buildTaxAuditReport(countries, await TaxVisitStore.read());
      const filename = `supernomad-tax-evidence-${report.generatedAt.slice(0, 10)}`;
      if (format === 'json') download(JSON.stringify(report, null, 2), 'application/json', `${filename}.json`);
      if (format === 'csv') download(reportCsv(report), 'text/csv;charset=utf-8', `${filename}.csv`);
      if (format === 'xlsx') {
        const XLSX = await import('xlsx');
        const workbook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(workbook, XLSX.utils.json_to_sheet([{ title: report.title, generatedAt: report.generatedAt, limitations: report.limitation }]), 'Read first');
        XLSX.utils.book_append_sheet(workbook, XLSX.utils.json_to_sheet(report.countries), 'Day counts and sources');
        XLSX.utils.book_append_sheet(workbook, XLSX.utils.json_to_sheet(report.visits), 'Recorded visits');
        XLSX.writeFile(workbook, `${filename}.xlsx`);
      }
      if (format === 'pdf') {
        const { jsPDF } = await import('jspdf');
        const doc = new jsPDF();
        let y = 20;
        const line = (text: string, size = 10) => {
          doc.setFontSize(size);
          const wrapped: string[] = doc.splitTextToSize(pdfReportText(text), 170);
          for (const value of wrapped) {
            if (y > 275) { doc.addPage(); y = 20; }
            doc.text(value, 20, y);
            y += size > 10 ? 8 : 5;
          }
          y += 3;
        };
        line(report.title, 16);
        line(`Generated ${new Date(report.generatedAt).toUTCString()}`);
        line(report.limitation);
        if (!report.countries.length && !report.visits.length) line('No recorded data yet. No residency or day-count conclusion is possible.');
        for (const row of report.countries) {
          line(`${row.country} (${row.code})`, 12);
          line(`Dashboard recorded days: ${row.recordedDashboardDays ?? 'not recorded'}; actual visit days: ${row.actualVisitDays ?? 'not calculated'}`);
          line(row.dayCountIndicator);
          line(`Source: ${row.source}; reviewed: ${row.sourceReviewed || 'not recorded'}`);
          line(row.warnings);
        }
        line('Recorded visits - provenance retained', 12);
        for (const visit of report.visits) line(`${visit.id} | ${visit.countryCode} | ${visit.arrival} to ${visit.departure} | ${visit.provenance} | booking: ${visit.bookingId || 'none'}`);
        doc.save(`${filename}.pdf`);
      }
      setMessage(`Downloaded ${format.toUpperCase()}. Review source dates and limitations before relying on the report.`);
    } catch { setMessage('Export failed. No report was generated; please retry.'); }
    finally { setBusy(false); }
  }
  return <div className="space-y-4"><SourceOfTruthChip domain="tax" /><Card><CardHeader><CardTitle>Tax day evidence report</CardTitle><CardDescription>Your recorded country totals and visit records, with dated official-source links. No AI calls or uploads.</CardDescription></CardHeader><CardContent className="space-y-4">
    <p className="text-sm text-muted-foreground">This is an evidence summary for review, not a certified tax-residency decision or legal opinion. Actual visits and demo plans are labeled separately. Border stamps, accommodation proof and financial evidence are not invented or automatically verified.</p>
    <div className="grid gap-2 sm:grid-cols-2">{(['pdf', 'csv', 'xlsx', 'json'] as const).map(format => <Button key={format} variant="outline" disabled={busy} onClick={() => exportReport(format)}>{format === 'pdf' ? 'Download Tax Audit PDF' : format === 'xlsx' ? 'Export Excel' : `Export ${format.toUpperCase()}`}</Button>)}</div>
    {message && <p role="status" className="text-sm">{message}</p>}
  </CardContent></Card></div>;
}
