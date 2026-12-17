import { useVoiceConversation } from '@/hooks/useVoiceConversation';
import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { TAX_RESIDENCY_RULES, getTaxRule } from '@/data/taxResidencyRules';
import { taxTripImpact } from '@/utils/taxTripImpact';
import { TaxVisitStore, TAX_VISITS_CHANGED, type TaxVisit } from '@/services/TaxVisitStore';
import type { StoredDemoBooking } from '@/services/DemoBookingStore';

export function TaxVisitReview({ booking }: { booking?: StoredDemoBooking }) {
  const itinerary = booking?.result.order.itinerary;
  const outbound = itinerary?.legs?.find(leg => leg.direction === 'outbound');
  const returning = itinerary?.legs?.find(leg => leg.direction === 'return');
  const [country, setCountry] = useState(booking ? '' : 'US');
  const [arrival, setArrival] = useState((outbound?.arrivalLocal || (booking?.bookingType === 'hotel' ? itinerary?.departureLocal : itinerary?.arrivalLocal) || '').slice(0, 10));
  const [departure, setDeparture] = useState((returning?.departureLocal || (booking?.bookingType === 'hotel' ? itinerary?.arrivalLocal : '') || '').slice(0, 10));
  const [visits, setVisits] = useState<TaxVisit[]>([]);
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  const { sttSupported, startListening, stopListening, isListening } = useVoiceConversation();
  useEffect(() => {
    let active = true;
    const load = () => TaxVisitStore.read().then(rows => { if (active) setVisits(rows); });
    void load();
    window.addEventListener(TAX_VISITS_CHANGED, load);
    return () => { active = false; window.removeEventListener(TAX_VISITS_CHANGED, load); };
  }, []);
  const rule = getTaxRule(country);
  async function review(save: boolean, provenance: TaxVisit['provenance']) {
    setBusy(true);
    try {
      const visit: TaxVisit = { id: booking ? `${booking.id}:${country}` : `${provenance}:${country}:${arrival}:${departure}`, countryCode: country, arrival, departure, provenance, bookingId: booking?.id };
      if (!arrival || !departure || departure < arrival) throw new Error('Enter valid arrival and departure dates in order.');
      const actual = visits.filter(row => row.provenance === 'manual');
      const windows = taxTripImpact(actual, visit);
      if (save) await TaxVisitStore.save(visit);
      const detail = windows.map(({ base, projected: result }) => `${result.windowDescription}: recorded baseline ${base.daysCounted} days; with this visit ${result.daysCounted}. ${result.daysRemaining} days to the selected day-count threshold.${result.daysRemaining <= 14 ? ' Near threshold: professional review recommended.' : ''} ${result.warnings.join(' ')}`).join(' \n');
      setMessage(`${save ? provenance === 'manual' ? 'Actual presence saved. ' : 'Demo plan saved separately; actual days unchanged. ' : 'Preview only. '}${detail}`);
    } catch (error) { setMessage(error instanceof Error ? error.message : 'Review unavailable.'); }
    finally { setBusy(false); }
  }
  return <Card><CardHeader><CardTitle>Review trip tax impact</CardTitle></CardHeader><CardContent className="space-y-3">
    <p className="text-xs text-muted-foreground">Choose the destination country yourself. Planned and simulated travel never becomes actual presence automatically. Dates use local calendar days; confirm midnight presence where applicable. No AI call is needed.</p>
    <label className="block text-sm">Country rule<select aria-label="Country rule" value={country} onChange={e => { setCountry(e.target.value); setMessage(''); }} className="mt-1 block w-full rounded-md border bg-background p-2"><option value="">Choose destination country</option>{Object.values(TAX_RESIDENCY_RULES).map(r => <option key={r.countryCode} value={r.countryCode}>{r.countryName}</option>)}</select></label>
    <div className="grid gap-3 sm:grid-cols-2"><label className="text-sm">Arrival date<Input aria-label="Arrival date" type="date" value={arrival} onChange={e => { setArrival(e.target.value); setMessage(''); }} /></label><label className="text-sm">Departure date<Input aria-label="Departure date" type="date" value={departure} onChange={e => { setDeparture(e.target.value); setMessage(''); }} /></label></div>
    {rule && <p className="text-xs">Rule: {rule.partialDayRule} · <a href={rule.source} target="_blank" rel="noopener noreferrer" className="underline">Source of truth: {rule.authority}</a> · last reviewed {rule.lastVerified}. Source age is checked in every calculation.</p>}
    <div className="flex flex-wrap gap-2"><Button disabled={busy} onClick={() => review(false, 'demo-plan')}>Preview tax impact</Button><Button variant="outline" disabled={busy} onClick={() => review(true, 'demo-plan')}>Save demo plan</Button>{!booking && <Button variant="outline" disabled={busy} onClick={() => review(true, 'manual')}>Record actual presence</Button>}</div>
    {sttSupported && <Button variant="outline" disabled={busy} onClick={() => isListening ? stopListening() : startListening(text => {
      const command = text.toLowerCase().replace(/[.!?]/g, '').trim();
      if (command === 'preview tax impact') void review(false, 'demo-plan');
      else if (command === 'save demo plan') void review(true, 'demo-plan');
      else if (command === 'record actual presence' && !booking) void review(true, 'manual');
      else setMessage('Say Preview tax impact, Save demo plan, or Record actual presence after reviewing the fields.');
    })}>{isListening ? 'Stop tax listening' : 'Speak tax command'}</Button>}
    {message && <p role="status" className="rounded-md border bg-muted/30 p-3 text-sm">{message}</p>}
  </CardContent></Card>;
}
