# PlanB Trip

PlanB Trip is a frontend-only mobile app prototype for independent travelers adapting a day when weather, closures, queues, cancellations, available time, or energy changes. It recommends a replacement for the affected activity while preserving the rest of the itinerary.

The recommender is a transparent local simulation, not a trained machine-learning model. Destination, venue, weather, price, route, timing, and availability details are sample data.

## Run

Open `index.html` directly in a modern browser. There is no build step, server, package installation, API key, or backend. Core app behavior is local. Activity and destination photos load from stable Unsplash image URLs; if those URLs cannot load, a local styled fallback is displayed.

## Main flows

- **Welcome:** Log in, create a simulated account, or explore as a guest.
- **Home:** See the active trip’s disruption, choose one of six moods, start Plan B, or open today’s itinerary. **Update disruption** opens recommendations directly for the affected activity; **Find my Plan B** opens reason selection first.
- **Trip selector:** Switch among Edinburgh, Rome, and Athens; add another trip instance with dates. Repeated destinations remain separate trips with independent state.
- **Plan B:** Pick a disruption, adjust time, budget, or energy, then compare, sort, save, and inspect eligible alternatives. Both entry points share the destination-specific filters, target-aware ranking, and activity cards.
- **Replacement:** Replace only the disrupted itinerary activity. Budget updates account for the previous replacement; Undo restores the prior activity and budget.
- **Saved:** Saved activities are scoped to the currently selected trip.
- **Profile:** Edit trip preferences, set appearance, simulate authentication, log out, or reset sample trip changes.

The Home, Saved, and Profile bottom navigation remains available on every screen. Activity detail screens preserve the navigation section from which they were opened.

## First-time onboarding and manual trips

Create account starts a new, empty personal profile and opens **Your first trip**. Log in reopens the matching local personal profile when available, or the returning demo profile for an unmatched sample login. Raw email and password values are not persisted; a local SHA-256 lookup key (with a local-only fallback where Web Crypto is unavailable) associates a returning login with its profile. This hash is only a prototype lookup mechanism, not authentication security. The signed-in session keeps a generated profile ID and display name in sessionStorage.

Add a trip from **Your first trip**, Home, or the trip selector. Trip details require a name, one of the three supported sample destinations, start/end dates, and a positive traveler count. Calendar dates are expanded inclusively using UTC calendar arithmetic, so November 12–15 creates four day records. A new trip receives no sample itinerary activities.

Build your itinerary by selecting a day and adding activities. Each entry has a name, text location, start time, duration, optional per-person estimated cost, notes, and optional Fixed booking status. Blank cost remains unknown and is excluded from known-cost totals. Activities are ordered by start time; overlaps require explicit confirmation; activities that pass midnight are rejected. Edit changes the existing activity, and deletion requires confirmation. Review and Finish later both allow open days and even an entirely empty itinerary.

Finish later saves the trip as **In progress** and returns Home. Review shows each day, identifies open days, and reports known per-person costs and an estimated group total separately. Save trip & go home marks the trip saved without filling any open day. Continue planning reopens the same trip and existing activities.

For new user-created activities, Plan B uses the active destination’s sample catalog and includes the activity’s inferred category/tags, selected day/time, disruption reason, mood, preferences, budget, and next scheduled activity in matching and schedule checks. If category inference is unclear, the user selects one in the Plan B flow. Walking values for arbitrary locations are explicitly sample estimates, not route-verified distances. Fixed bookings are not moved automatically; explicitly replacing one requires confirmation. That confirmation changes only the prototype itinerary and does not cancel a real reservation or issue a refund. Unknown original activity costs are never credited as refunds.

Browser storage uses a profile map and account lookup keys under `plan-b-trip-v3`. The former `plan-b-trip-v2` and `plan-b-trip-demo-v1` formats migrate into the separate `demo` profile without clearing existing Rome data. Each newly created profile receives its own empty trip list; resetting a personal profile does not modify demo trips. These local profiles are prototype data, not secure accounts. Log in is a frontend simulation: it looks up the local profile hash or falls back to the existing sample demo profile; it does not authenticate real credentials. Passwords and raw email addresses are never stored. The profile lookup hash is not an authentication security mechanism.

## Sample trip data

The first-time visual demo opens Edinburgh. The built-in trips have distinct sample itineraries and activity catalogues:

| Destination | Currency | Sample budget | Sample disruption |
| --- | --- | ---: | --- |
| Edinburgh | GBP (£) | £45 per person | Dean Village walk rained out |
| Rome | EUR (€) | €35 per person | Outdoor walking tour rained out |
| Athens | EUR (€) | €40 per person | Acropolis hillside walk paused |

The separate demo profile contains the three seeded sample trips. Adding a personal trip creates a new, empty manual itinerary and copies only that destination’s sample recommendation catalog; it never copies the demo itinerary activities. Reusing a destination creates a separate trip ID and date range. Demo trip content is fictional and not verified venue information.

## Recommendation simulation

Each destination has its own alternatives with interest tags, mood tags, sample cost, duration, walking and onward travel estimates, indoor/outdoor setting, effort level, sample availability, description, and stable illustrative image URL.

Hard filters run before ranking. Candidates are excluded if unavailable in the sample scenario, already in the itinerary (including the current replacement), over the remaining budget or walking limit, unable to fit the time window including travel, or too late for the next fixed activity. The disrupted item is not offered as a replacement.

Eligible activities are ranked using a small documented rule score: +5 per matching interest; +15 for a matching mood; weather favors indoors (+9) and penalizes outdoors (-4); tiredness favors lower effort and shorter walks; limited time modestly favors shorter activities; queue suitability, flexibility, energy fit, and walking time add smaller adjustments. Mood never overrides hard constraints. Results can also be sorted by cost or walking distance. “Why it fits” explanations are generated from each activity’s actual sample data and active constraints.

## Photos and credits

Photos are illustrative and are not verified pictures of the fictional venues. Results, Saved, and detail views reuse the same image for each activity. Direct URLs are stable Unsplash CDN photo IDs, with a styled fallback if a request fails. Photos need an internet connection to load; recommendation and itinerary behavior do not.

Image sources used in `script.js`:

- `photo-1554118811-1e0d58224f24` — café interiors.
- `photo-1564399579883-451a5d44ec08` — museum/exhibition spaces.
- `photo-1577083552431-6e5fd01aa342` — artwork and galleries.
- `photo-1470252649378-9c29740c9fa8` — gardens and outdoor landscapes.
- `photo-1507842217343-583bb7270b66` — libraries and bookshops.
- `photo-1555939594-58d7cb561ad1` — food and market dishes.
- `photo-1500375592092-40eb2168fd21` — coast and waterfronts.
- `photo-1470770841072-f978cf4d019e` — Scottish landscape.
- `photo-1519608487953-e999c86e7455` — outdoor landscape.
- `photo-1441986300917-64674bd600d8` — shops and market interiors.
- `photo-1578749556568-bc2c40e68b61` — ceramics.
- `photo-1490750967868-88aa4486c946` — flowers and glasshouses.
- `photo-1509440159596-0249088772ff` — bakery goods.
- `photo-1552832230-c0197dd311b5` — illustrative Roman architecture.
- `photo-1555993539-1732b0258235` — illustrative Athens architecture.

Source: [Unsplash](https://unsplash.com/). The [Unsplash License](https://unsplash.com/license) permits free use and does not require attribution; source IDs are listed here for traceability and attribution is welcome. No local image files were downloaded or fabricated.

## Appearance

Light and dark themes use CSS custom properties. Until the user chooses a theme, the app follows the system color preference. An explicit choice is stored as `plan-b-trip-theme` in localStorage and restored on reload. If storage is unavailable, the selected appearance still applies for the current page session.

## Storage and authentication limits

Trip data is stored in profile-scoped localStorage under `plan-b-trip-v3`. The app migrates the former `plan-b-trip-demo-v1` Rome state and `plan-b-trip-v2` multi-trip state into the separate `demo` profile, preserving that data while selecting Edinburgh as the fresh visual demo. It does not automatically clear old data during migration.

Log in and Create account are simulated frontend flows. They accept sample credentials according to the form rules; credentials are not verified or sent anywhere. Password fields are cleared after submission and password/email values are not stored. Only session type and optional display name are kept in sessionStorage. Local trip data is demo data, not protected account storage and not securely separated into real user accounts.

## Future work

A production service would require verified venue and route data, live weather and availability, location and privacy controls, and secure account storage. A trained recommender would need consented representative feedback, evaluation, monitoring, and clear explanations. None of those external services or trained models are part of this prototype.

## Manual test checklist

1. Open `index.html` and confirm Edinburgh is the fresh visual demo.
2. Explore as a guest; check Home, Saved, and Profile navigation on welcome and app screens.
3. Switch between Edinburgh, Rome, and Athens and verify distinct itinerary content and currency.
4. Add a trip with valid dates, then add the same destination again with different dates.
5. Choose Curious and Foodie in turn; compare the first recommendation.
6. Report a disruption and compare/sort alternatives under the active constraints.
7. Save an activity, switch trips, and confirm the other trip has an independent Saved list.
8. Replace an activity, replace it again, and verify budget arithmetic and Undo.
9. Create an account with valid sample details; verify it starts with zero trips and no email/password is stored.
10. Create a November 12–15 trip; verify four day entries, add/edit/delete activities, and review while days are open.
11. Finish later, reload, continue the same trip, and test the unsaved-edit save/discard/continue prompt.
12. Run Plan B from a manually entered activity, including unclear category selection and a fixed-booking confirmation.
13. Log in to the demo profile and verify its three prefilled trips remain separate from the personal profile.
14. Toggle dark mode, refresh, and verify the theme persists; test 360px, 390px, and desktop widths.
15. Test date validation, overlaps, after-midnight rejection, empty recommendations, photo fallback, and Reset demo.

GitHub Copilot assisted with the implementation of this interactive prototype.
