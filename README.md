# PlanB Trip

**HW1 — Interactive mobile app mockup**

Plans change. Your trip goes on.

PlanB Trip helps travellers adapt an existing itinerary when an activity becomes unsuitable or difficult to reach. Instead of starting a new search from scratch, the user sees the affected plan, explores alternatives that fit the remaining day, and previews the change before confirming it.

**Quick review:** open `index.html` in a modern browser and select **Explore demo**. No account, installation, API key or build step is required.

## App concept

The intended user is a traveller who has already planned a trip and wants help when rain, a venue closure, a transport disruption or an overly tight schedule affects that plan.

The concept focuses on **context-aware itinerary repair**: connect a disruption to a particular activity, recommend a suitable replacement, and explain how it fits around the next stop. This is the proposed differentiating focus, rather than a claim that no competing travel product exists.

The interface uses a mobile phone layout, an ivory/sage/lilac light theme and a charcoal dark theme.

## Intelligent component: a recommender system

The intelligent component demonstrated by the mockup is a **context-aware activity recommender**. A trained predictive model is not claimed or needed for this HW1 submission.

The demo uses a small, pre-loaded catalog of illustrative activities. Its deterministic recommendation logic:

1. Excludes outdoor alternatives when the relevant disruption is rain.
2. Filters alternatives by the selected budget.
3. Checks the selected time limit, including illustrative outbound and return travel.
4. Checks whether the visit and illustrative onward travel leave enough time before the next activity, including the user's preferred buffer.
5. Ranks the remaining alternatives by their match with the selected mood.

Each suggestion explains why it fits. If no option satisfies the constraints, the interface offers an honest empty state and lets the user adjust them.

**Example:** a simulated rain notice affects the 10:00 park walk. The user selects **Find my Plan B**, compares indoor options, and sees the price, visit duration and time remaining before the next stop. They can preview and confirm a replacement, then undo it.

These are lightweight rules over sample data, not a trained machine-learning model or a live recommendation service. The interactive screens demonstrate the intended recommendation experience.

## Suggested review walkthrough

1. Open the app and choose **Explore demo**. A three-day Edinburgh example is loaded.
2. Browse the home-screen alerts with the arrows. Each alert identifies an affected activity, date and time. Open the source row to see the explanation of the simulated notice.
3. Choose **Find my Plan B**, expand **Why this Plan B?**, and try **Adjust time, budget & mood**.
4. Save an option with the heart. In **Saved**, select its image, title or **See details** to open its detail page.
5. Preview a replacement, review the old/new plan and its next-stop impact, confirm it, and try **Undo**.
6. Open **View your itinerary** and switch between **Day view** and **Full trip**. Activities can be added or removed.
7. In **Profile**, edit the display name, try dark mode, and open **Travel preferences**. Adjust the rhythm, walking comfort and getting-around preference.
8. To test a strike, select **Public transport**, save preferences, and enable **Transport strike** in **Explore demo scenarios**. Notices refer to journeys between activities, not to a fictional activity type called transport. Walking or car preferences suppress these notices.
9. Use the destination dropdown to add, switch or delete trips. New trips start without activities or external notices. Sign-up also starts with no trips.

Refresh or log out to restart. The sample trip is loaded only when **Explore demo** is selected.

## What works and what is simulated

| Area | HW1 behaviour |
| --- | --- |
| Navigation and forms | Clickable screens, custom validation, calendar/time pickers and password visibility control. |
| Authentication | Simulated sign-up/login. Sample credentials are accepted; no real account is created. Emails and passwords are not stored or sent. |
| Trips and activities | Temporary, editable browser-memory state. Refresh/logout clears it. |
| Recommendations | Pre-loaded examples filtered and ranked with the rules above. Photos, prices and availability are illustrative. |
| Weather and venue notices | User-controlled simulated scenarios, attached only to relevant activities. No external feeds are connected. |
| Transport notices | Simulated journey disruption when public transport is selected and there are two stops to connect. Actual services/routes are not verified. |
| Schedule checks | Start times, visit durations and rhythm buffers are checked. Sample routes also have sample travel estimates. Unknown travel is not presented as a known zero-minute journey. |
| Walking reminders | Available when the day's activities have illustrative walking estimates; compared with the user's comfort preference. Missing estimates do not generate a fabricated total. |
| Source information | Explicitly labelled as simulated. No real closure, forecast, timestamp verification or disruption is reported. |
| Saved, preview and Undo | Working local interactions to demonstrate the intended user experience. |

There are no bookings, payments, production notifications, backend services, live maps, weather APIs or trained predictive models. Walking comfort is a user preference, not a health assessment.

## Running locally

### Option 1: open the file

Open `index.html` in Chrome, Safari, Edge or another modern browser. Keep `src` and `assets` next to it. The app uses a regular script and does not require a server for this option.

### Option 2: use the optional development server

With Node.js 18 or newer installed, open a terminal in this project folder:

```sh
npm run dev
```

Visit **http://localhost:5510**. No `npm install` is required because the project has no package dependencies. Stop the server with **Ctrl+C**.

If the port is occupied, stop the old server or, on macOS/Linux, use:

```sh
PORT=5511 npm run dev
```

Then visit `http://localhost:5511`.

### Option 3: use Python

```sh
python3 -m http.server 5510
```

Then visit `http://localhost:5510`.

## Repository contents

| Path | Purpose |
| --- | --- |
| `index.html` | Single app entry point. |
| `src/app.js` | Session model, pages, sample activities, alerts, recommendations, forms, profile controls and saved details. |
| `src/styles.css` | Responsive mobile shell, components and light/dark themes. |
| `assets/` | Local illustrative images used by the app. Required for the complete visual experience. |
| `server.mjs` | Optional dependency-free local static server. |
| `package.json` | Run/start/test commands and supported Node version. |
| `tests/app.test.cjs` | Automated scenarios for recommendation constraints, alert relevance, trip isolation, preferences, Undo and reset. |
| `PHOTO-CREDITS.md` | Sources and context for the illustrative stock images. |
| `.gitignore` | Excludes local dependencies, environment files, logs and operating-system metadata. |

All application code, interface text, comments and repository documentation are in English. The stock images illustrate the idea; they are not verified photographs of specific recommended venues.

## Validation

```sh
npm test
```

The project includes 15 automated scenario checks. The interactive flow has also been reviewed in a browser, including sign-up/login, trip creation/switching/deletion, custom pickers, profile editing, dark mode, saved details, transport preferences, filters, preview, confirmation and Undo.

## AI assistance and scope

ChatGPT assisted with the interface design, front-end implementation and demo interactions. AI assistance in creating the mockup is separate from the application's proposed intelligent component: the app does not call an AI service at runtime.

This submission is a clickable HW1 prototype using pre-loaded examples. Future iterations could connect verified venue, weather and route data, expand the recommendation catalog and evaluate recommendations using explicit user feedback. Those integrations are outside the current submission.


### Destination search
City suggestions use Open-Meteo Geocoding (GeoNames data), requiring internet. Selecting a result fills its country. Ambiguous city names show region/country choices. Manual country selection remains available if lookup fails. Only search text is sent to Open-Meteo; no credentials or other trip fields. Free endpoint is intended for non-commercial use. Currency conversions remain the bundled reference snapshot, not live rates.


### For You and Share a find
The navigation is Home / Itinerary / For You / Profile; Saved is in Profile. For You uses illustrative inspiration cards (the same starter catalogue across destinations), ranked by selected interests. It does not retrieve real local venues or events. Two explicitly labelled sample traveller posts demonstrate the community layout. New finds are local to this browser and filtered by exact destination text and optional event date within the selected trip. Saved discovery ideas can be added to a day; overlaps and midnight crossings are blocked. Opening hours, travel feasibility and community moderation are not connected. Live multi-user sharing requires a backend. Logout clears local finds along with the demo session.


### Saved collections
Saved Plan B ideas keep their source trip, day and original activity; discovery ideas are grouped under For You. The same idea can be saved for different activities. Replacement is revalidated against current time, budget, conditions and next stop and still requires preview and confirmation. Older saves without a source are shown under Earlier saved ideas. Collections and their source references persist locally and clear on logout.


### Prototype data and external sources
Notices, venues, community examples, route estimates and costs remain illustrative; no live weather or venue verification is connected. Currency conversions use a static ECB snapshot dated 8 December 2026, not live rates. Source: https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/index.en.html . City search: GeoNames data via Open-Meteo (https://open-meteo.com/ and https://www.geonames.org/). Requires internet. Trips and posts persist only in this browser. These details were moved out of the main screens during visual cleanup.
