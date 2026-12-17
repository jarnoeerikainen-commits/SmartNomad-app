import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plane, Hotel, UtensilsCrossed, Music2, Trophy, ArrowUpRight, Sparkles, Check } from 'lucide-react';
import { DEMO_APP_ENTRY } from '@/utils/mobileEntry';
import arrival from '@/assets/cinematic-arrival.webp.asset.json';
import hotel from '@/assets/boutique-suite.webp.asset.json';
import dining from '@/assets/candlelit-dining.webp.asset.json';
import evening from '@/assets/stadium-evening.webp.asset.json';

const stages = [
  { id: 'flight', label: 'Flight', icon: Plane, image: arrival.url, title: 'Begin with a better departure.', detail: 'Business cabin · morning departure', reply: 'For this demo, we’ll start with a morning Lisbon–Madrid flight and business-cabin preference. Your dates and current offers need checking before any booking.' },
  { id: 'hotel', label: 'Hotel', icon: Hotel, image: hotel.url, title: 'A stay that feels like you.', detail: 'Boutique style · central Madrid · quiet room', reply: 'Let’s pair the journey with a boutique-style hotel in central Madrid and a quiet room. These are example preferences—not a verified property or room offer.' },
  { id: 'dining', label: 'Restaurant', icon: UtensilsCrossed, image: dining.url, title: 'Make room for a memorable table.', detail: 'Spanish cuisine · vegetarian options · relaxed terrace', reply: 'For dinner, we’ll explore Spanish cuisine, vegetarian options, and a relaxed terrace atmosphere. The restaurant must confirm dietary needs, opening hours, and table availability.' },
  { id: 'evening', label: 'Evening', icon: Music2, image: evening.url, title: 'An evening worth travelling for.', detail: 'Concert or football · your favourite artist or team', reply: 'Choose a concert or football match and tell us your favourite artist or team. Real dates, fixtures, venues, and ticket availability need verification before we include an event.' },
] as const;

export const JourneyPreview = () => {
  const [active, setActive] = useState<(typeof stages)[number]['id']>('flight');
  const [activity, setActivity] = useState<'concert' | 'football'>('concert');
  const [artist, setArtist] = useState('');
  const [team, setTeam] = useState('');
  const stage = stages.find(s => s.id === active)!;
  const favourite = activity === 'concert' ? artist : team;
  return (
    <section id="journey" className="sn-section sn-journey-section">
      <div className="sn-container">
        <div className="sn-section-heading"><div><div className="sn-eyebrow">ONE REQUEST / THE WHOLE EXPERIENCE</div><h2 className="sn-title">Not just a flight.<br /><em>Your kind of Madrid.</em></h2></div><p className="sn-copy max-w-sm">The right departure. A hotel that fits. A favourite table. An evening you’ll remember. Explore how a complete journey comes together.</p></div>
        <div className="sn-journey-shell">
          <div className="sn-journey-top"><div><span className="sn-small-label">ILLUSTRATIVE JOURNEY</span><h3>Lisbon <span>→</span> Madrid</h3></div><span className="sn-demo-label">DEMO PREFERENCES · NOT BOOKINGS</span></div>
          <div role="group" aria-label="Journey stages" className="sn-journey-stages">{stages.map(({ id, label, icon: Icon }, i) => <button key={id} onClick={() => setActive(id)} aria-pressed={active === id}><span className="sn-stage-index">0{i+1}</span><Icon size={17} />{label}<span className="sn-stage-indicator" /></button>)}</div>
          <div className="sn-journey-content">
            <div className="sn-journey-scene" key={stage.id}><img src={stage.image} alt={`AI-generated illustrative ${stage.label.toLowerCase()} scene`} loading="lazy" /><div className="sn-scene-overlay" /><div className="sn-scene-caption"><span className="sn-eyebrow">{stage.label.toUpperCase()} / YOUR PREFERENCES FIRST</span><h4>{stage.title}</h4><p>{stage.detail}</p></div><span className="sn-scene-credit">AI-generated scene · not a verified place or event</span></div>
            <div className="sn-journey-panel"><div className="flex items-center gap-2 text-site-gold text-xs mb-4"><Sparkles size={17} /> CONCIERGE DEMO</div><p key={stage.id} className="sn-journey-reply" aria-live="polite">{stage.reply}</p>
              {active === 'evening' && <div className="sn-evening-controls"><div role="group" aria-label="Evening preference" className="flex gap-2 mb-4"><button onClick={() => setActivity('concert')} aria-pressed={activity === 'concert'} className="sn-prompt"><Music2 size={15} />Concert</button><button onClick={() => setActivity('football')} aria-pressed={activity === 'football'} className="sn-prompt"><Trophy size={15} />Football match</button></div><label htmlFor="journey-favourite">{activity === 'concert' ? 'Favourite artist' : 'Favourite team'} <span>(optional demo preference)</span></label><input id="journey-favourite" value={favourite} onChange={e => activity === 'concert' ? setArtist(e.target.value) : setTeam(e.target.value)} maxLength={80} placeholder={activity === 'concert' ? 'Name an artist you love' : 'Name the team you follow'} /><p>Only used in this preview. Nothing is booked or saved to your profile.</p></div>}
              <div role="region" className="sn-complete-plan" aria-label="Complete journey summary"><span className="sn-small-label">YOUR COMPLETE PLAN / DEMO</span><div><Plane size={16} /><p><strong>Flight preferences</strong><span>Business cabin · morning departure</span></p><Check size={12} /></div><div><Hotel size={16} /><p><strong>Hotel preferences</strong><span>Boutique · central Madrid · quiet room</span></p><Check size={12} /></div><div><UtensilsCrossed size={16} /><p><strong>Restaurant preferences</strong><span>Spanish · vegetarian options · terrace</span></p><Check size={12} /></div><div>{activity === 'concert' ? <Music2 size={16} /> : <Trophy size={16} />}<p><strong>{activity === 'concert' ? 'Concert preference' : 'Football match preference'}</strong><span>{favourite.trim() || (activity === 'concert' ? 'Favourite artist not selected' : 'Favourite team not selected')}</span></p></div></div>
              <Link to={DEMO_APP_ENTRY} className="sn-button sn-button-gold mt-6">Review travel in the app <ArrowUpRight size={16} /></Link><p className="sn-journey-disclaimer">Illustrative response, not live AI. Check real schedules, venue details, and availability before making any reservation.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export const JourneyStory = () => (
  <section className="sn-story-section sn-section" aria-label="Travel lifestyle story"><div className="sn-container"><div className="sn-section-heading"><div><div className="sn-eyebrow">ARRIVE / SETTLE IN / GO BEYOND</div><h2 className="sn-title">The itinerary is only<br /><em>the beginning.</em></h2></div><a href="#journey" className="sn-text-link">Explore the complete journey <ArrowUpRight size={17} /></a></div><div className="sn-story-grid">{[{ image: hotel.url, label: 'STAY SOMEWHERE THAT FITS', title: 'Your home, away.', stage: 'hotel' }, { image: dining.url, label: 'TASTE THE CITY', title: 'A table. A moment.', stage: 'dining' }, { image: evening.url, label: 'MAKE THE EVENING YOURS', title: 'Be there for it.', stage: 'evening' }].map(item => <a href="#journey" className={`sn-story-card sn-story-${item.stage}`} key={item.stage}><img src={item.image} alt="" loading="lazy" /><div className="sn-scene-overlay" /><div><span>{item.label}</span><h3>{item.title}</h3><ArrowUpRight size={22} /></div></a>)}</div><p className="sn-story-credit">AI-generated lifestyle imagery · illustrative, not verified properties or scheduled events.</p></div></section>
);
