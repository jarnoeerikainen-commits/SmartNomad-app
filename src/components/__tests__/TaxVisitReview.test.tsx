import { beforeEach, describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import type { StoredDemoBooking } from '@/services/DemoBookingStore';
import { TaxVisitReview } from '../TaxVisitReview';
const speech = vi.hoisted(() => ({ text: '' }));
vi.mock('@/hooks/useVoiceConversation', () => ({ useVoiceConversation: () => ({ sttSupported: true, isListening: false, stopListening: vi.fn(), startListening: async (callback: (text: string) => void) => callback(speech.text) }) }));
const save = vi.fn(async (..._args: unknown[]) => {});
vi.mock('@/services/TaxVisitStore', () => ({ TAX_VISITS_CHANGED: 'tax-change', TaxVisitStore: { read: async () => [], save: (...args: unknown[]) => save(...args) } }));
describe('TaxVisitReview', () => {
  beforeEach(() => { save.mockClear(); speech.text = ''; });
  it('previews without writes and records only after an explicit action', async () => {
    render(<TaxVisitReview />);
    fireEvent.change(screen.getByLabelText('Arrival date'), { target: { value: '2026-01-01' } });
    fireEvent.change(screen.getByLabelText('Departure date'), { target: { value: '2026-01-05' } });
    fireEvent.click(screen.getByRole('button', { name: 'Preview tax impact' }));
    await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent('with this visit 5'));
    expect(save).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole('button', { name: 'Save demo plan' }));
    await waitFor(() => expect(save).toHaveBeenCalledWith(expect.objectContaining({ provenance: 'demo-plan' })));
    expect(screen.getByRole('status')).toHaveTextContent('actual days unchanged');
  });
  it('uses the same reviewed save for a spoken command', async () => {
    render(<TaxVisitReview />);
    fireEvent.change(screen.getByLabelText('Arrival date'), { target: { value: '2026-01-01' } });
    fireEvent.change(screen.getByLabelText('Departure date'), { target: { value: '2026-01-05' } });
    speech.text = 'Save demo plan';
    fireEvent.click(screen.getByRole('button', { name: 'Speak tax command' }));
    await waitFor(() => expect(save).toHaveBeenCalledWith(expect.objectContaining({ provenance: 'demo-plan', arrival: '2026-01-01', departure: '2026-01-05' })));
  });
  it('prefills hotel civil dates, not time-only check-in/check-out values', () => {
    const booking = { id: 'hotel', bookingType: 'hotel', result: { order: { itinerary: { departureLocal: '2027-01-01T15:00', arrivalLocal: '2027-01-05T12:00', checkIn: '15:00', checkOut: '12:00' } } } } as StoredDemoBooking;
    render(<TaxVisitReview booking={booking} />);
    expect(screen.getByLabelText('Arrival date')).toHaveValue('2027-01-01');
    expect(screen.getByLabelText('Departure date')).toHaveValue('2027-01-05');
    expect(screen.queryByRole('button', { name: 'Record actual presence' })).not.toBeInTheDocument();
    expect(screen.getByLabelText('Country rule')).toHaveValue('');
  });

});
