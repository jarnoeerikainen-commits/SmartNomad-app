import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import Landing from '../Landing';
import { DEMO_APP_ENTRY } from '@/utils/mobileEntry';
vi.mock('@/services/AffiliateService', () => ({ AffiliateService: { captureRefFromUrl: vi.fn() } }));
const open = () => render(<MemoryRouter><Landing /></MemoryRouter>);
describe('public website previews', () => {
  it('keeps preview conversations local and states that sports introductions are paused', () => {
    open();
    fireEvent.click(screen.getByRole('button', { name: 'Sports & local life' }));
    expect(screen.getByText(/Availability needs confirmation with the venue; people introductions remain paused/)).toBeInTheDocument();
    expect(screen.getByText(/not a live AI conversation/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Tax-day review' }));
    expect(screen.getByText(/keep planned travel separate/)).toBeInTheDocument();
  });
  it('shows illustrative planned totals without changing actual presence', () => {
    open();
    fireEvent.change(screen.getByRole('slider'), { target: { value: '30' } });
    expect(screen.getByText('72', { exact: true })).toBeInTheDocument();
    expect(screen.getByText('42 sample recorded days')).toBeInTheDocument();
    expect(screen.getByText(/Planned days are not confirmed presence/)).toBeInTheDocument();
    fireEvent.change(screen.getByRole('slider'), { target: { value: '0' } });
    expect(screen.getByText('42', { exact: true })).toBeInTheDocument();
  });
  it('preserves direct Concierge demo entry from the website', () => {
    open();
    for (const link of screen.getAllByRole('link', { name: 'Demo APP' })) expect(link).toHaveAttribute('href', DEMO_APP_ENTRY);
    expect(screen.getByRole('link', { name: 'Meet your Concierge' })).toHaveAttribute('href', DEMO_APP_ENTRY);
  });
});
