import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Check, ChevronDown, Globe2, Lock, Mic, Plane, PlayCircle, ShieldCheck, Sparkles, Calculator, FileCheck, Trophy, Fingerprint, MessageCircle, Compass } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { DEMO_APP_ENTRY } from '@/utils/mobileEntry';
import logo from '@/assets/supernomad-logo.jpg';
import heroImg from '@/assets/landing-hero.jpg';
import travelImg from '@/assets/landing-travel.jpg';
import lifestyleImg from '@/assets/landing-lifestyle.jpg';

const examples = {
  travel: { prompt: 'Help me plan Lisbon → Madrid.', reply: 'Let’s start with your dates and cabin preference. Then we can compare travel options and review a demo itinerary together.', label: 'Travel planning', icon: Plane },
  tax: { prompt: 'Help me review my tax days.', reply: 'Open Tax Intelligence to record confirmed arrival and departure dates. We’ll keep planned travel separate and show country-specific rules for your review.', label: 'Tax-day review', icon: Calculator },
  sport: { prompt: 'Find somewhere to play padel.', reply: 'Which city would you like to explore? I can help review source-listed venues. Availability needs confirmation with the venue; people introductions remain paused.', label: 'Sports & local life', icon: Trophy },
};
type Example = keyof typeof examples;

const capabilities = [
  { icon: Plane, title: 'Travel, together', desc: 'Organize flights, hotels, loyalty preferences, and user-approved travel demos.' },
  { icon: Calculator, title: 'Every day accounted for', desc: 'Review actual presence, country rules, and the impact of planned trips.' },
  { icon: FileCheck, title: 'A clearer border crossing', desc: 'Visa information, travel-authorisation guidance, and official source links.' },
  { icon: Fingerprint, title: 'Identity on your terms', desc: 'An encrypted local vault and permission choices you control.' },
  { icon: Compass, title: 'Feel at home, anywhere', desc: 'Discover workspaces, city services, weather, and sports venues.' },
  { icon: MessageCircle, title: 'Your world, connected', desc: 'User-initiated community conversations and everyday local discovery.' },
];

const DemoLink = ({ children = 'Demo APP', className = '' }: { children?: React.ReactNode; className?: string }) => (
  <Link to={DEMO_APP_ENTRY} className={`sn-button sn-button-gold ${className}`}>{children}<ArrowUpRight size={17} aria-hidden="true" /></Link>
);
const Eyebrow = ({ children }: { children: React.ReactNode }) => <div className="sn-eyebrow">{children}</div>;

const Landing: React.FC = () => {
  const [filmOpen, setFilmOpen] = useState(false);
  const [example, setExample] = useState<Example>('travel');
  const [plannedDays, setPlannedDays] = useState(12);
  const current = examples[example];
  useEffect(() => {
    document.title = 'SuperNomad — The Operating System for Global Citizens';
    document.querySelector('meta[name="description"]')?.setAttribute('content', 'Your borderless life, one app. Explore AI Concierge, tax-day records, travel planning, identity controls, and local life with SuperNomad.');
    import('@/services/AffiliateService').then(({ AffiliateService }) => AffiliateService.captureRefFromUrl());
  }, []);

  return (
    <div className="sn-site">
      <a href="#main" className="sn-skip">Skip to content</a>
      <header className="sn-header">
        <div className="sn-container flex items-center justify-between gap-4 py-4">
          <a href="#top" aria-label="SuperNomad home" className="flex items-center gap-3 shrink-0">
            <img src={logo} alt="" width={36} height={36} className="rounded-lg object-cover" />
            <span className="font-display text-xl tracking-tight">Super<span className="text-site-gold">Nomad</span></span>
          </a>
          <nav aria-label="Main navigation" className="hidden lg:flex gap-7 text-xs text-site-muted">
            <a href="#concierge">Concierge AI</a><a href="#ecosystem">The ecosystem</a><a href="#pricing">Membership</a><a href="#trust">Our principles</a>
          </nav>
          <DemoLink className="sn-header-cta" />
        </div>
      </header>
      <main id="main">
        <section id="top" className="sn-hero">
          <img src={heroImg} alt="" className="sn-hero-background" width={1920} height={1080} />
          <div className="sn-hero-shade" />
          <div className="sn-container relative">
            <div className="grid lg:grid-cols-[1.1fr_1fr] items-center gap-14 lg:gap-12">
              <div>
                <Eyebrow><span className="sn-line" /> THE OPERATING SYSTEM FOR GLOBAL CITIZENS</Eyebrow>
                <h1 className="sn-hero-title">Life without<br />borders.<br /><em>Not without order.</em></h1>
                <p className="sn-hero-copy">Your borderless life, one app. Bring travel, tax days, identity, and local life into one considered AI experience.</p>
                <div className="flex flex-wrap gap-3 mt-8"><DemoLink /><button className="sn-button sn-button-quiet" onClick={() => setFilmOpen(true)}><PlayCircle size={18} /> Watch the film</button></div>
                <p className="mt-4 text-xs text-site-muted">Explore the demo. No signup required.</p>
                <div className="sn-hero-trust"><span><Lock size={14} /> Encrypted local vault</span><span><Mic size={14} /> Voice-enabled Concierge</span></div>
              </div>
              <div className="sn-command" aria-label="Illustrative product preview">
                <div className="sn-command-top"><span className="flex items-center gap-2"><Globe2 size={15} /> YOUR WORLD. IN PERSPECTIVE.</span><span className="sn-demo-label">DEMO PREVIEW</span></div>
                <div className="sn-orbit" aria-hidden="true">
                  <div className="sn-orbit-circle sn-orbit-outer" /><div className="sn-orbit-circle sn-orbit-inner" />
                  <svg viewBox="0 0 400 240" className="sn-globe"><defs><radialGradient id="globeFill"><stop stopColor="currentColor" stopOpacity="0.13" /><stop offset="1" stopColor="currentColor" stopOpacity="0.01" /></radialGradient></defs><circle cx="200" cy="120" r="95" fill="url(#globeFill)" /><g fill="none" stroke="currentColor" strokeWidth="0.6" opacity="0.55"><circle cx="200" cy="120" r="95" /><ellipse cx="200" cy="120" rx="48" ry="95" /><ellipse cx="200" cy="120" rx="78" ry="95" /><ellipse cx="200" cy="120" rx="95" ry="32" /><ellipse cx="200" cy="120" rx="95" ry="66" /><path d="M105 120h190M200 25v190" /></g><path d="M137 92Q211 20 272 143" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 5" /><circle cx="137" cy="92" r="4" fill="currentColor" /><circle cx="272" cy="143" r="4" fill="currentColor" /></svg>
                  <span className="sn-orbit-caption">A little less complexity.<br /><strong>A world more possibility.</strong></span>
                </div>
                <div className="sn-command-row"><span className="sn-icon"><Plane size={19} /></span><div><span className="sn-small-label">YOUR NEXT CHAPTER</span><div className="mt-1 text-sm">Lisbon <span className="text-site-gold mx-2">→</span> Madrid</div></div><span className="sn-demo-label ml-auto">Illustrative itinerary</span></div>
                <div className="sn-command-bottom"><span><ShieldCheck size={14} /> You remain in control</span><ArrowUpRight size={16} /></div>
                <div className="sn-floating-note"><Sparkles size={18} className="text-site-gold" /><div><strong>Your Concierge, one tap away.</strong><span>Research. Review. Decide.</span></div></div>
              </div>
            </div>
            <div className="sn-hero-bottom"><span>DESIGNED FOR A LIFE IN MOTION</span><a href="#concierge">Discover SuperNomad <ChevronDown size={14} /></a></div>
          </div>
        </section>

        <div className="sn-category-strip" aria-label="Product areas"><div className="sn-container flex flex-wrap justify-between gap-5">{['AI CONCIERGE', 'TAX INTELLIGENCE', 'TRAVEL & IDENTITY', 'LOCAL LIFE'].map(x => <span key={x}>{x}</span>)}</div></div>

        <section id="concierge" className="sn-section sn-concierge">
          <div className="sn-container grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div><Eyebrow>01 / YOUR PERSONAL COMMAND LAYER</Eyebrow><h2 className="sn-title">Less searching.<br /><em>More living.</em></h2><p className="sn-copy">Meet your AI Concierge. A place to think through your next trip, review your travel days, or find your footing in a new city.</p><div className="sn-feature-lines"><span><Mic size={17} /> Speak naturally, or type your request.</span><span><ShieldCheck size={17} /> Review options. Keep the final say.</span><span><Globe2 size={17} /> Bring your cross-border world together.</span></div><DemoLink>Meet your Concierge</DemoLink></div>
            <div className="sn-terminal">
              <div className="sn-terminal-head"><div className="flex items-center gap-3"><span className="sn-avatar"><Sparkles size={22} /></span><div><strong className="font-display text-lg">SuperNomad Concierge</strong><p className="text-xs text-site-muted mt-1">A more considered kind of assistance</p></div></div><span className="sn-demo-label">DEMO</span></div>
              <div className="sn-terminal-body"><div className="sn-chat-user">{current.prompt}</div><div className="flex gap-3 mt-7"><Sparkles size={17} className="shrink-0 mt-1 text-site-gold" /><div aria-live="polite"><p className="sn-chat-reply">{current.reply}</p><span className="sn-chat-caption">Illustrative response · not a live AI conversation</span></div></div></div>
              <div className="sn-prompt-area"><p className="sn-small-label mb-3">EXPLORE A CONVERSATION</p><div className="flex flex-wrap gap-2">{(Object.keys(examples) as Example[]).map(key => { const Icon = examples[key].icon; return <button key={key} onClick={() => setExample(key)} aria-pressed={example === key} className="sn-prompt"><Icon size={13} />{examples[key].label}</button>; })}</div></div>
              <Link to={DEMO_APP_ENTRY} className="sn-terminal-footer">Continue in the app <ArrowRight size={16} /></Link>
            </div>
          </div>
        </section>

        <section id="problem" className="sn-section sn-pearl">
          <div className="sn-container grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className="sn-tax-preview"><div className="flex justify-between gap-3 items-center"><span className="sn-small-label">TAX DAYS / PLANNING VIEW</span><span className="sn-demo-label">DEMO DATA</span></div><div className="sn-tax-count"><span>{42 + plannedDays}</span><div>illustrative days<br />including this plan</div></div><div className="sn-day-grid" aria-hidden="true">{Array.from({ length: 84 }, (_, i) => <span key={i} className={i < 42 ? 'sn-day-recorded' : i < 42 + plannedDays ? 'sn-day-planned' : ''} />)}</div><div className="flex flex-wrap gap-5 text-xs my-6"><span className="flex items-center gap-2"><i className="sn-key sn-day-recorded" />42 sample recorded days</span><span className="flex items-center gap-2"><i className="sn-key sn-day-planned" />{plannedDays} planned days</span></div><label htmlFor="planned-days" className="text-sm flex justify-between mb-3">Explore a planned stay <strong>{plannedDays} days</strong></label><input id="planned-days" type="range" min="0" max="30" value={plannedDays} onChange={e => setPlannedDays(Number(e.target.value))} className="sn-range" /><p className="text-xs leading-relaxed mt-5 text-site-muted">Illustrative day totals only. Not a residency determination or a Schengen calculation. Planned days are not confirmed presence.</p></div>
            <div><Eyebrow>02 / MAKE EVERY DAY COUNT</Eyebrow><h2 className="sn-title">Cross borders.<br /><em>Keep perspective.</em></h2><p className="sn-copy">A travel day is more than a date on a calendar. Keep confirmed visits separate from plans, review country-specific rules, and take clearer records to your advisor.</p><div className="sn-feature-lines"><span><Check size={17} /> Actual presence and demo plans stay separate.</span><span><Check size={17} /> Review the impact before changing your itinerary.</span><span><Check size={17} /> Export your records for professional review.</span></div><DemoLink>Explore Tax Intelligence</DemoLink><p className="text-xs text-site-muted mt-4">Informational tools, not tax or immigration advice.</p></div>
          </div>
        </section>

        <section id="ecosystem" className="sn-section">
          <div className="sn-container"><div className="sn-section-heading"><div><Eyebrow>03 / ONE CONNECTED ECOSYSTEM</Eyebrow><h2 className="sn-title">A world of tools.<br /><em>One place to begin.</em></h2></div><p className="sn-copy max-w-sm">From your first question to your next chapter, explore the tools that make a borderless life easier to organize.</p></div>
            <Tabs defaultValue="travel" className="sn-showcase"><TabsList className="sn-tabs" aria-label="Explore product areas"><TabsTrigger value="travel">Travel</TabsTrigger><TabsTrigger value="tax">Tax Intelligence</TabsTrigger><TabsTrigger value="identity">Identity Vault</TabsTrigger><TabsTrigger value="local">Local Life</TabsTrigger></TabsList>
              {[{ id: 'travel', img: travelImg, label: 'THE NEXT CHAPTER', title: 'Your journey. Thought through.', desc: 'Bring itinerary research, loyalty preferences, and approved demo bookings into one conversation.', icon: Plane }, { id: 'tax', img: heroImg, label: 'A CLEARER PICTURE', title: 'Your travel days, in context.', desc: 'Review confirmed visits and planned stays alongside country-specific day-counting information.', icon: Calculator }, { id: 'identity', img: travelImg, label: 'PRIVACY BY CHOICE', title: 'Carry less. Control more.', desc: 'Organize sensitive records in your encrypted local vault and review permissions before connected actions.', icon: Fingerprint }, { id: 'local', img: lifestyleImg, label: 'BEYOND THE ITINERARY', title: 'Find your rhythm in a new city.', desc: 'Discover workspaces, local services, and source-listed sports venues when you ask. People introductions remain paused.', icon: Trophy }].map(item => <TabsContent key={item.id} value={item.id} className="sn-tab-panel"><img src={item.img} alt="" loading="lazy" /><div className="sn-tab-shade" /><div className="sn-tab-copy"><item.icon size={27} className="text-site-gold mb-6" /><Eyebrow>{item.label}</Eyebrow><h3 className="font-display text-3xl md:text-4xl mt-4 mb-5">{item.title}</h3><p className="text-site-muted text-sm leading-relaxed max-w-md">{item.desc}</p><DemoLink className="mt-7">Explore the app</DemoLink></div></TabsContent>)}
            </Tabs>
            <div className="sn-capabilities">{capabilities.map(({ icon: Icon, title, desc }) => <div key={title} className="sn-capability"><Icon size={22} /><h3>{title}</h3><p>{desc}</p></div>)}</div>
          </div>
        </section>

        <section id="how" className="sn-section sn-how"><div className="sn-container"><Eyebrow>04 / SIMPLE BY DESIGN</Eyebrow><div className="sn-section-heading"><h2 className="sn-title">Complex life.<br /><em>Considered simplicity.</em></h2><p className="sn-copy max-w-sm">Start with curiosity. Add only the context you choose. Move forward on your terms.</p></div><div className="sn-steps">{[{ title: 'Step inside', desc: 'Explore the demo without signup. See how the tools fit your life.' }, { title: 'Make it yours', desc: 'Choose your preferences, review consent, and add relevant travel context.' }, { title: 'Find your next move', desc: 'Ask your Concierge, review your records, and decide what comes next.' }].map((step, i) => <div key={step.title}><span className="sn-step-number">0{i + 1}</span><h3>{step.title}</h3><p>{step.desc}</p></div>)}</div></div></section>

        <section id="pricing" className="sn-section"><div className="sn-container"><div className="text-center max-w-2xl mx-auto"><Eyebrow>05 / YOUR MEMBERSHIP</Eyebrow><h2 className="sn-title">Start freely.<br /><em>Go further.</em></h2><p className="sn-copy">Explore the demo before choosing your membership.</p></div><div className="sn-pricing"><div className="sn-price-card"><Eyebrow>THE ESSENTIALS</Eyebrow><h3>Free</h3><p>A place to begin your borderless life.</p><div className="sn-price">$0<span>/ month</span></div><ul>{['AI Concierge — chat mode', 'Visa and travel-authorisation hub', 'Snomad ID encrypted vault', 'User-approved travel booking demo', 'Community, weather, and travel advisories'].map(x => <li key={x}><Check size={15} />{x}</li>)}</ul><DemoLink /></div><div className="sn-price-card sn-price-premium"><Eyebrow>A MORE COMPLETE PERSPECTIVE</Eyebrow><h3>Premium</h3><p>For a life that moves across borders.</p><div className="sn-price">$4.99<span>/ month</span></div><ul>{['Everything in Free', 'AI Concierge — voice + chat with memory', 'Tax-day and residency review tools', 'Travel reports with PDF and Excel exports', 'Priority support'].map(x => <li key={x}><Check size={15} />{x}</li>)}</ul><DemoLink /></div></div></div></section>

        <section id="trust" className="sn-section sn-pearl"><div className="sn-container"><div className="sn-section-heading"><div><Eyebrow>06 / TRUST IS A DESIGN PRINCIPLE</Eyebrow><h2 className="sn-title">Your life is personal.<br /><em>Keep it that way.</em></h2></div><Link to="/privacy-policy" className="sn-text-link">Read our privacy policy <ArrowUpRight size={17} /></Link></div><div className="sn-trust-grid">{[{ icon: Lock, title: 'An encrypted local vault', desc: 'AES-256-GCM encryption for locally stored vault data.' }, { icon: ShieldCheck, title: 'Permission, not assumption', desc: 'Review consent choices before connected actions.' }, { icon: Fingerprint, title: 'Control over your records', desc: 'Account-data deletion tools and clear privacy information.' }].map(({ icon: Icon, title, desc }) => <div key={title}><Icon size={26} /><h3>{title}</h3><p>{desc}</p></div>)}</div><p className="sn-trust-notice">SuperNomad provides informational guidance, not professional tax, legal, immigration, or medical advice. Demo itineraries and illustrative previews are not confirmed bookings. Review the <Link to="/terms">Terms & Conditions</Link> for details.</p></div></section>

        <section className="sn-final"><div className="sn-container text-center"><Eyebrow>THE WORLD IS STILL YOURS TO EXPLORE</Eyebrow><h2 className="sn-title">Your next chapter.<br /><em>A clearer beginning.</em></h2><p className="sn-copy max-w-md mx-auto">See what a more organized borderless life could look like.</p><DemoLink className="mt-7" /><p className="text-xs text-site-muted mt-5">In your browser. On your terms.</p></div></section>
      </main>
      <footer className="sn-footer"><div className="sn-container"><div className="flex flex-col md:flex-row justify-between gap-8 pb-9"><div><a href="#top" className="font-display text-2xl">Super<span className="text-site-gold">Nomad</span></a><p className="text-sm text-site-muted mt-3">The Operating System for Global Citizens.</p></div><nav aria-label="Footer navigation" className="flex flex-wrap gap-x-7 gap-y-4 text-xs text-site-muted"><a href="#ecosystem">Features</a><a href="#pricing">Pricing</a><Link to="/privacy-policy">Privacy Policy</Link><Link to="/terms">Terms & Conditions</Link></nav></div><div className="sn-footer-bottom"><span>© {new Date().getFullYear()} SuperNomad</span><span>Built for a life beyond borders.</span></div></div></footer>
      <Dialog open={filmOpen} onOpenChange={setFilmOpen}><DialogContent className="sn-film max-w-5xl"><DialogTitle className="font-display text-xl">The SuperNomad film</DialogTitle>{filmOpen && <video src="/videos/supernomad-teaser.mp4" poster={heroImg} controls autoPlay playsInline preload="metadata" className="w-full rounded-lg" />}<DialogDescription className="text-xs text-site-muted">AI-generated brand film · illustrative scenes, not a record of live services.</DialogDescription></DialogContent></Dialog>
    </div>
  );
};
export default Landing;
