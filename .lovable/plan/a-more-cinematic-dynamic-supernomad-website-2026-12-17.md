# A more cinematic, dynamic SuperNomad website

## Direction
Keep the cinematic-photo opening, but make the photography the experience rather than a dark backdrop. Retain champagne gold, obsidian, midnight teal, and warm pearl. Add depth, bigger imagery, and purposeful movement without blinking indicators, busy animation, or changes to the app’s AI and booking behavior.

## 1. Art-direct the photography
- Create coordinated editorial images: a premium arrival scene, a boutique hotel interior, a candlelit restaurant, and a concert/football atmosphere.
- Use text-free imagery with consistent warm lighting and rich contrast. Label generated scenes as illustrative; never imply a pictured place is a verified hotel, restaurant, or scheduled event.
- Make the opening image more visible with localized shading behind text instead of darkening the entire photograph.
- Replace repeated imagery in the product showcase with distinct scenes, and add an asymmetric visual story connecting travel, stays, dining, and evenings out.

## 2. Replace the simple Lisbon–Madrid preview with a complete journey
The current opening preview shows a globe and Lisbon–Madrid route; the travel conversation asks only about dates and cabin preference. Expand these into a clearly labeled, interactive demo journey:

```text
Lisbon → Madrid
  Flight preferences → Hotel preferences → Dining → Concert or football
                       ↓
                Review the complete plan
```

- Flight: show example cabin and departure-time preferences, not invented fares or availability.
- Hotel: show example hotel style, preferred area, and room preferences.
- Dining: show example cuisine, dietary needs, and preferred atmosphere.
- Evening: let visitors choose a concert or football match and enter a favourite artist or team. Start with no artist/team selected, rather than pretending to know their tastes.
- Tapping a stage updates the relevant picture, preference summary, and illustrative Concierge response.
- Keep an always-visible complete-plan summary so the hotel, restaurant, and evening are not hidden behind the flight.
- Explain that real schedules, venue details, tickets, and availability require checking in the app or with the provider. No confirmed reservation or purchase claims.

## 3. Add premium motion and richer visual rhythm
- Add soft entrance transitions when sections enter view.
- Add subtle image depth and slow, limited movement where it improves the story; avoid continual animation across every card.
- Animate transitions between journey stages and feature tabs, not the headline text.
- Add tactile image-card interactions, fine highlights, and stronger layering.
- Provide reduced-motion alternatives and keep all content readable without motion. On phones, use a compact stage selector and vertically stacked imagery/summary without horizontal page overflow.

## 4. Preserve what matters
- Keep the cinematic photo rather than a looping background video.
- Preserve direct Demo APP entry into Concierge, the existing film, pricing, privacy links, and actual tax tools.
- Keep public sports introductions paused.
- No new paid AI calls, automatic research, background workers, or scheduled jobs. Website demo interactions run locally. One-time image generation uses creation credits; it is separate from the running-credit budget.
- Do not change app-owned user preferences or tax records when visitors interact with the website demo.

## Technical details
- Use the Lovable CLI for image generation and save approved media through Lovable assets.
- Scope styling and motion to the public website using semantic tokens.
- Keep the demo journey separate from live Concierge, search, tax, and payment logic.
- Add focused interaction tests for stage selection, complete-plan visibility, concert/football choice, and demo-entry preservation.

## Verification
- Check desktop, compact-screen, and phone layouts in the running website, including screenshots of the opening, journey, and image story.
- Exercise all journey stages, favourite artist/team input, feature tabs, film, and Demo APP entry.
- Confirm image loading, keyboard operation, reduced-motion behavior, and no extra AI requests from previews.
- Run website regression tests, public-claim checks, and the latest build checks before saving the changes.

## Completion standard
A visibly richer, image-led website with a coherent end-to-end Lisbon–Madrid demo—not just a flight card—while staying truthful, usable, and economical to run.
