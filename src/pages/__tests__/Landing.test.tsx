import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import Landing from '../Landing';
import { DEMO_APP_ENTRY } from '@/utils/mobileEntry';
vi.mock('@/services/AffiliateService', () => ({ AffiliateService: { captureRefFromUrl: vi.fn() } }));
const open = () => render(<MemoryRouter><Landing /></MemoryRouter>);
describe('public website previews', () => {
  it('opens with a clear promise and five visual product stories', () => {
    open();
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('One App.Your own AI Concierge.');
    expect(document.querySelector('.sn-hero-copy')).toHaveTextContent('Plan travel. Track tax days.Feel at home anywhere.');
    const tabs = screen.getByRole('tablist', { name: 'What SuperNomad can do' });
    for (const name of ['AI Concierge', 'Travel Planning', 'Tax Day Calculator', 'Identity Vault', 'Local Life']) {
      expect(screen.getByRole('tab', { name })).toBeInTheDocument();
    }
    expect(tabs).toBeVisible();
    fireEvent.mouseDown(screen.getByRole('tab', { name: 'Tax Day Calculator' }), { button: 0, ctrlKey: false });
    expect(screen.getByText('Keep track of your tax days.')).toBeInTheDocument();
    for (const link of screen.getAllByRole('link', { name: 'Explore Tax Intelligence' })) expect(link).toHaveAttribute('href', DEMO_APP_ENTRY);
  });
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
    for (const link of screen.getAllByRole('link', { name: 'Meet your Concierge' })) expect(link).toHaveAttribute('href', DEMO_APP_ENTRY);
  });
  it('keeps flight, hotel, restaurant and evening visible throughout the journey', () => {
    open();
    const summary = screen.getByRole('region', { name: 'Complete journey summary' });
    expect(summary).toHaveTextContent('Hotel preferences');
    expect(summary).toHaveTextContent('Restaurant preferences');
    expect(summary).toHaveTextContent('Concert preference');
    fireEvent.click(screen.getByRole('button', { name: /02 Hotel/ }));
    expect(screen.getByText('A stay that feels like you.')).toBeInTheDocument();
    expect(summary).toHaveTextContent('Flight preferences');
    fireEvent.click(screen.getByRole('button', { name: /03 Restaurant/ }));
    expect(screen.getByText('Make room for a memorable table.')).toBeInTheDocument();
  });
  it('keeps favourite artist and team optional and separate without writing to the profile', () => {
    const write = vi.spyOn(Storage.prototype, 'setItem');
    open();
    fireEvent.click(screen.getByRole('button', { name: /04 Evening/ }));
    expect(screen.getByLabelText(/Favourite artist/)).toHaveValue('');
    fireEvent.change(screen.getByLabelText(/Favourite artist/), { target: { value: 'Favourite artist example' } });
    expect(screen.getByRole('region', { name: 'Complete journey summary' })).toHaveTextContent('Favourite artist example');
    fireEvent.click(screen.getByRole('button', { name: /^Football match$/ }));
    expect(screen.getByLabelText(/Favourite team/)).toHaveValue('');
    fireEvent.change(screen.getByLabelText(/Favourite team/), { target: { value: 'Favourite team example' } });
    expect(screen.getByRole('region', { name: 'Complete journey summary' })).toHaveTextContent('Favourite team example');
    fireEvent.click(screen.getByRole('button', { name: /^Concert$/ }));
    expect(screen.getByLabelText(/Favourite artist/)).toHaveValue('Favourite artist example');
    expect(write).not.toHaveBeenCalled();
    write.mockRestore();
  });

});
