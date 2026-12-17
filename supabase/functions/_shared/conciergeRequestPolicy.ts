export const CONCIERGE_COST_POLICY = {
  model: 'google/gemini-3-flash-preview',
  premiumEscalationEnabled: false,
  automaticFollowUps: false,
  automaticEvaluator: false,
} as const;
export function conciergeRequestScope(text: string) {
  return {
    travel: /\b(flight|hotel|travel|trip|itinerary|airport|holiday|book|visa)\b/i.test(text),
    venues: /\b(restaurant|dining|gym|golf|padel|tennis|sport|sports|swim|pool|club|venue|spa|sauna)\b/i.test(text),
    tax: /\b(tax|residency|presence|schengen|day count|day calculator)\b/i.test(text),
  };
}
export function activeConciergeRequest(messages: { role: string; content: string }[]): string {
  const user = messages.filter(message => message.role === 'user').slice(-6);
  const last = user[user.length - 1]?.content || '';
  const direct = conciergeRequestScope(last);
  if (Object.values(direct).some(Boolean) || /^(hi|hello|hey|thanks|thank you)[.! ]*$/i.test(last.trim())) return last;
  // Short clarifications retain the immediately preceding explicit request.
  if (last.length <= 160 && !/\b(what|tell|explain|find|search|help|instead|new topic)\b/i.test(last)) {
    const previous = user.slice(0, -1).reverse().find(message => Object.values(conciergeRequestScope(message.content)).some(Boolean));
    if (previous) return `${previous.content}\nClarification: ${last}`;
  }
  return last;
}
export function venueCityForRequest(request: string, fallback?: string): string | undefined {
  const explicit = /\b(?:in|near)\s+([A-Za-z][A-Za-z -]{1,60}?)(?=[.!?,\n]|\s+(?:tomorrow|today|on|for|this|next)\b|$)/i.exec(request)?.[1]?.trim();
  return explicit || fallback;
}
export function selectPlatformKnowledge(knowledge: string, text: string): string {
  const words = new Set((text.toLowerCase().match(/[a-z]{3,}/g) || []));
  const blocks = knowledge.split(/\n---\n/);
  const selected = blocks.filter(block => {
    const heading = block.split('\n').find(line => line.startsWith('**')) || '';
    return /APP SECTIONS|VOICE CONTROL|PAYMENT SAFETY/i.test(heading) || [...words].some(word => heading.toLowerCase().includes(word));
  });
  return selected.join('\n---\n');
}
export const CONCIERGE_VERIFIED_GUIDANCE = `Priority guidance: Use supernomad.app only. Keep replies short; ask only for missing details. Preserve user tone modes and tap/voice choices. Do not invent prices, availability, reviews, tax outcomes, holidays or live weather. Cite supplied sources or say unverified.
Tax: correct screen path is Tax Hub -> Calculators -> Review trip tax impact; the button is Preview tax impact, NOT Analyze. Never claim a residency decision. Never invent supernomad.app subpage URLs; app navigation is a contextual reply action. Tax: never infer residence from a universal 183-day rule or summed days across countries. Direct the user to Tax Hub → Review trip tax impact for country-specific deterministic calculations and dated sources. Demo travel is not actual presence. Suggest explicit visit review after itinerary approval.
Sports: on explicit request, help find sourced venues for the chosen sport, city and time. Ask about skill level, access and equipment only if needed. No SportBuddy people matching, nearby-user lists, invitations, recommendation popups or spoken introductions; global pause remains active. Venue opening times, price, availability and current weather are unverified unless supplied by a current provider. Do not say you checked or searched courts when no search tool result exists. Do not make seasonal heat or weather claims while asking clarifying questions.
Premium analysis is not enabled. Never claim Astra ran, invent a specialist result or start another model. No unsolicited follow-up generation. Airport transfers in both directions require independent review. User-present approval and all simulation disclosures remain mandatory.`;

export function isSportsVenueRequest(request: string): boolean {
  return /\b(tennis|padel|golf|swim|swimming|sports?|sportbuddy|sportsbuddy|sports buddy|sport buddy)\b/i.test(request);
}
export function unsupportedSportsReply(city?: string): string {
  const where = city ? ` in ${city.replace(/[<>\r\n]/g, '').slice(0, 60)}` : '';
  return `I don't have sourced sports venue listings${where} or live availability in this request. Share your preferred area and an official venue link to review. Fees and current weather are unverified; people introductions remain paused.\n\n[[CHIPS]]\n- Specify area | reply | Specify my preferred area for sports venue planning\n- Review venue link | reply | Review an official sports venue link I provide\n[[/CHIPS]]`;
}

export function sportsVenueReply(request: string, rows: { name: string; category: string; source_urls: string[] | null }[], city?: string): string {
  const sport = /\b(tennis|padel|golf|swim|swimming)\b/i.exec(request)?.[1];
  const candidates = rows.filter(row => {
    const matches = sport ? new RegExp(sport === 'swimming' ? 'swim' : sport, 'i').test(`${row.name} ${row.category}`) : /sport|fitness|tennis|padel|golf|swim/i.test(row.category);
    return matches && row.source_urls?.some(url => { try { const parsed = new URL(url); return parsed.protocol === 'https:' && !parsed.username && !parsed.password; } catch { return false; } });
  }).slice(0, 3);
  if (!candidates.length) return unsupportedSportsReply(city);
  const links = candidates.map(row => ({ name: row.name.replace(/[\r\n|]/g, ' ').split('[').join(' ').split(']').join(' ').slice(0, 100), source: row.source_urls!.find(url => { try { const parsed = new URL(url); return parsed.protocol === 'https:' && !parsed.username && !parsed.password; } catch { return false; } })! }));
  return `Stored source-listed options, not live availability:\n${links.map(row => `- ${row.name}: ${row.source}`).join('\n')}\nConfirm opening times, equipment and all fees directly. No booking or people introduction is made.\n\n[[CHIPS]]\n${links.map((row, index) => `- Open venue ${index + 1} | open | ${row.source}`).join('\n')}\n[[/CHIPS]]`;
}
