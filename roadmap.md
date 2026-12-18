# Booking readiness roadmap

## Homepage-first mobile demo entry

- [x] Show the public homepage on first and repeat phone website visits.
- [x] Make Demo APP open Concierge directly without changing AI or booking behavior.
- [x] Verify entry regressions, 155 app tests, and fresh/repeat button flows at six phone/desktop sizes.

## Active Concierge choices and voice parity

- [x] Replace unhandled option events with contextual Concierge actions and safe link handling.
- [x] Use the same action route for tap, typed selection, and spoken selection; preserve explicit booking/payment approval.
- [x] Correct typed-marker routing for mixed replies and add calendar proposal rendering on phones.
- [x] Run action regressions (all 17 option kinds), 154 app tests, and real desktop/mobile reply-and-tap flows with controlled speech-recognition checks.

## Easier mobile entry and Concierge

- [x] Open Concierge first on phones, preserve desktop/website access and explicit navigation.
- [x] Make cookie choice the only startup interaction; remove automatic introductions and permission prompts.
- [x] Preserve age restrictions and all travel/payment logic.
- [x] Verify phone sizes, keyboard-aware layout, first/repeat entry, real chat/search, voice controls, and automated tests.
- [ ] Verify real microphones and physical iPhone/Android keyboards; blocked on physical-device testing outside the sandbox.

## Public claims and staff-access cleanup

- [x] Remove static live indicators, unsourced figures, incident statistics, and unsupported absolute claims from the public website.
- [x] Remove Guardian/SOS, autonomous booking, and Agentic Wallet from current public capability and pricing copy.
- [x] Remove visible Back Office links and require an authenticated staff role for `/admin`.
- [x] Add regression tests and verify website, app, Concierge, and staff access on desktop and mobile.

## Concierge response reliability

- [x] Accept and display the current Responses API stream without empty assistant messages.
- [x] Preserve compatibility with legacy stream events and reject terminal or empty streams visibly.
- [ ] Verify normal questions and travel searches through automated, deployed-function, desktop, and mobile tests.

## Booking-card crash and provider cleanup

- [x] Reject impossible or malformed travel dates before starting offer search.
- [x] Make every booking date display fail safely instead of crashing the app.
- [x] Remove Google flight search from cards, menus, travel plans, and Concierge instructions.
- [x] Verify malformed, one-way, and return flight flows in tests and the running app.

## Concierge travel-commerce intelligence

- [x] Enforce supernomad.app-only brand references and evidence-based travel claims.
- [x] Normalize all travel-commerce prices to USD.
- [x] Preserve return versus one-way intent and default unspecified cabins to business.
- [x] Generate only validated, query-filled flight and hotel search links.
- [x] Make simulated checkout operationally complete without implying real funds or fulfilment.
- [x] Store and display complete flights, hotels, extras, payments, and transfers in Next Trip.
- [x] Add regression tests and verify desktop/mobile Concierge and Home flows.

## Home screen customization

- [x] Preserve visible, hidden, and pinned choices automatically between app openings.
- [x] Keep Home pins independent from sidebar visibility and restore them on reload.
- [x] Set a focused default navigation while retaining six independent Home pins.
- [x] Remove Business, Nomad, Family, Sport, and Sabbatical modes and demo-mode synchronization.
- [x] Verify focused tests, lint, build health, desktop flow, reload persistence, and mobile Home layout.

## Sidebar visibility cleanup

- [x] Make every non-system sidebar item obey Customize My App visibility.
- [x] Add Snomad ID and Corporate Travel to the customization registry and voice catalog.
- [x] Hide Finance & Payments and Travel Essentials completely when all their items are hidden.
- [x] Verify default-hidden state, manual re-enable persistence, desktop/mobile sidebar, tests, lint, and build.

## Global social introduction pause

- [x] Pause new-friend and SportBuddy introductions for every user.
- [x] Disable timed recommendation windows and spoken match announcements.
- [x] Hide people discovery, AI matching, and nearby-nomad discovery while paused.
- [x] Block social matching and proactive meetup nudges in both app and edge functions.
- [x] Verify focused tests and protected edge-function type checks.
- [ ] Verify the latest preview build and browser behavior after deployment.
- [ ] Deploy protected edge functions when the deployment environment provides Supabase access.

- [x] Add authorized flight and hotel offer/order gateway with explicit demo/live provenance.
- [x] Add secure traveller profiles and invitation-only booking mandates.
- [x] Add quote expiry, repricing, approval, idempotency, order reconciliation, and audit records.
- [x] Add card-token and Lightspark/stablecoin payment references without storing card numbers or private keys.
- [x] Add concierge booking proposal and confirmation controls for chat and voice.
- [x] Add John Smith as a masked Finnish demo traveller without retaining supplied passport, address, or phone values in source/browser storage.
- [x] Correct misleading wallet claims and prevent simulated receipts from being presented as real bookings.
- [x] Add tests for parsers, guardrails, expiration, redaction, mandate safety, and supplier reconciliation.
- [x] Run focused tests, edge-function tests, lint, build health checks, and desktop browser verification.
- [x] Document commercial/API credentials still required for live ticketing and hotel fulfilment.

## External blockers

- [ ] Connect an approved Duffel Flights account and request Duffel Stays access; blocked on commercial credentials.
- [ ] Connect an approved tokenized-card issuer/acquirer and Lightspark/UMA settlement account; blocked on commercial credentials.
- [ ] Add server-managed encryption before retaining exact passport, address, or phone data; blocked on an approved key-management design.
- [ ] Enable invitation-only autonomous purchases only after supplier/payment webhooks, concurrent-execution controls, refund servicing, and operator reconciliation pass production certification.

## Premium booking record and anonymous demo

- [x] Add deterministic flight/hotel detail, mandatory-fee breakdowns, and opt-in ancillary prices.
- [x] Add a full simulated completion record with masked traveller, approval, funding, and reconciliation status.
- [x] Ask about both airport-transfer directions and connect “Find a ride” to separate demo ride review.
- [x] Remove named demo selectors from the header and morning view; ignore legacy named demo URLs.
- [x] Keep John only as the masked Finnish demo traveller in You and simulated booking records.
- [x] Complete automated and browser verification.

## Clean Home and approved demo bookings

- [x] Reduce Home to Next Trip, Tax Days, and Threats Near You only.
- [x] Remove seeded upcoming trips and show only user-approved demo flight or hotel records.
- [x] Persist completed demo booking details safely and open the full record from Next Trip.
- [x] Verify flight and hotel completion, reload persistence, empty state, mobile layout, tests, lint, and build.

## Cost-conscious Concierge, tax and sports review
- [x] Preserve low-cost model and remove unsolicited extra AI follow-up/evaluator/co-pilot calls; scope context to requests.
- [x] Correct tax counting boundaries and add country-rule visit review with separate actual/demo records.
- [x] Connect Next Trip to tax-impact review and preserve encrypted local records.
- [x] Replace placeholder reports with truthful PDF/CSV/Excel/JSON downloads.
- [x] Improve on-demand sports venue guidance while keeping all introductions paused.
- [x] Run 183 regression tests, independent review and fixes, desktop/mobile tax/download/voice checks and deploy Concierge.
- [ ] Paid Astra escalation: owner approved a 15-credit daily maximum; remains blocked until enforceable daily spending controls are available.
- [ ] Enforce the owner’s maximum 15 running credits per day: no existing daily project blocking limit was found; no update was made and premium analysis remains disabled.

- [ ] Optional persisted-memory/proof services: verify authenticated account behavior beyond the anonymous demo test.

- [ ] Confirm the post-change daily running-credit trend after comparable traffic and billing ingestion; no exact savings or 15-credit blocking guarantee yet.

## High-tech luxury website
- [x] Redesign the public website with champagne/obsidian styling, stable typography and truthful interactive previews.
- [x] Verify three screen sizes, local preview choices, planned-day slider, feature tabs, film playback, direct Concierge entry, and 11 public website/entry tests.

## Cinematic website and complete journey
- [x] Create coordinated illustrative arrival, hotel, dining and evening images.
- [x] Add a complete local Lisbon–Madrid journey with hotel, dining, concert/football preferences.
- [x] Add purposeful motion, richer image stories and reduced-motion support.
- [x] Verify images, journey choices, keyboard/reduced-motion, film, demo entry and regression tests.

## Clear three-second website opening
- [x] Replace the busy opening collage with a simple business-traveller photograph and direct AI Concierge message.
- [x] Add five clear visual product slides immediately after the opening.
- [x] Preserve the detailed journey, local previews, app logic, and low-cost AI settings.
- [x] Verify focused tests, governance, keyboard/reduced-motion, film, images, and three screen sizes.
