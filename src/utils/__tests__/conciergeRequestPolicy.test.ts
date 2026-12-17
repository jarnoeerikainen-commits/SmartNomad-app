import { describe, expect, it } from 'vitest';
import { conciergeRequestScope, CONCIERGE_COST_POLICY, selectPlatformKnowledge } from '../../../supabase/functions/_shared/conciergeRequestPolicy';
describe('Concierge request and cost policy', () => {
  it('does not add premium escalation, follow-ups or evaluator calls', () => {
    expect(CONCIERGE_COST_POLICY.model).toBe('google/gemini-3-flash-preview');
    expect(CONCIERGE_COST_POLICY.premiumEscalationEnabled).toBe(false);
    expect(CONCIERGE_COST_POLICY.automaticFollowUps).toBe(false);
    expect(CONCIERGE_COST_POLICY.automaticEvaluator).toBe(false);
  });
  it('loads venue context only for venue and sports requests', () => {
    expect(conciergeRequestScope('Find tennis courts in Dubai').venues).toBe(true);
    expect(conciergeRequestScope('hello').venues).toBe(false);
    expect(conciergeRequestScope('tax residency review').tax).toBe(true);
    expect(conciergeRequestScope('Book a return flight').travel).toBe(true);
  });
  it('keeps relevant platform sections without injecting unrelated inventory', () => {
    const text = '**BANKING**\nBanks\n---\n**SPORTS**\nCourts\n---\n**APP SECTIONS**\nNavigation';
    const result = selectPlatformKnowledge(text, 'sports');
    expect(result).toContain('Courts');
    expect(result).toContain('Navigation');
    expect(result).not.toContain('Banks');
  });
});

import { activeConciergeRequest, venueCityForRequest } from '../../../supabase/functions/_shared/conciergeRequestPolicy';
describe('clarification context', () => {
  it('preserves sports sources after timing or skill-level clarification', () => {
    const context = activeConciergeRequest([{ role: 'user', content: 'Find tennis courts in Dubai' }, { role: 'assistant', content: 'What level?' }, { role: 'user', content: 'intermediate level' }]);
    expect(conciergeRequestScope(context).venues).toBe(true);
    expect(venueCityForRequest(context, 'London')).toBe('Dubai');
  });
  it('does not load venue sources for an unrelated greeting or changed topic', () => {
    const earlier = { role: 'user', content: 'Find tennis courts in Dubai' };
    expect(conciergeRequestScope(activeConciergeRequest([earlier, { role: 'user', content: 'hello' }])).venues).toBe(false);
    expect(conciergeRequestScope(activeConciergeRequest([earlier, { role: 'user', content: 'Explain currency conversion instead' }])).venues).toBe(false);
  });
});

import { isSportsVenueRequest, unsupportedSportsReply } from '../../../supabase/functions/_shared/conciergeRequestPolicy';
describe('missing sports evidence', () => {
  it('fails closed without invented venue claims, prices or source links', () => {
    expect(isSportsVenueRequest('Find tennis courts in Dubai')).toBe(true);
    expect(isSportsVenueRequest('Find SportBuddy')).toBe(true);
    expect(isSportsVenueRequest('Find restaurants')).toBe(false);
    const reply = unsupportedSportsReply('Dubai');
    expect(reply).toContain("don't have sourced");
    expect(reply).toContain('introductions remain paused');
    expect(reply).not.toContain('https://');
    expect(reply).not.toContain('4.3');
  });
});

import { sportsVenueReply } from '../../../supabase/functions/_shared/conciergeRequestPolicy';
describe('sports source-only responses', () => {
  it('uses only relevant source-listed records and never manufactures review scores', () => {
    const reply = sportsVenueReply('tennis in Dubai', [
      { name: 'Source-listed Tennis', category: 'tennis', source_urls: ['https://example.org/courts'] },
      { name: 'Unrelated Gym', category: 'fitness', source_urls: ['https://example.org/gym'] },
      { name: 'Unsourced Tennis', category: 'tennis', source_urls: [] },
    ], 'Dubai');
    expect(reply).toContain('Source-listed Tennis');
    expect(reply).toContain('https://example.org/courts');
    expect(reply).not.toContain('Unrelated Gym');
    expect(reply).not.toContain('Unsourced Tennis');
    expect(reply).toContain('not live availability');
  });
});
