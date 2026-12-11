# PlanB Trip

**HW2 — User feedback and redesign · V2**

*Plans change. Your trip goes on.*

PlanB Trip is an interactive mobile app prototype that helps travellers adapt their itinerary when weather, venue closures, transport disruptions or scheduling difficulties affect their plans.

This second version builds on the HW1 prototype and incorporates feedback from five reviewer teams.

## HW2 report

[Read the user feedback and redesign report]([report/PlanB_Trip_HW2_Report_Final.pdf](https://github.com/mararva3/plan-b-trip/blob/main/report/PlanB_Trip_HW2_Report.pdf))

The report documents the feedback received from each reviewer team, the changes implemented, and the reasons for not adopting certain suggestions. It also includes screenshots comparing the two versions.

## Main improvements in V2

- Clearer access to the demo from the welcome screen.
- A four-tab navigation: Home, Itinerary, For You and Profile.
- Clearer alerts and visual indicators for affected itinerary activities.
- Saved ideas organised into collections.
- A For You page with suggestions based on selected interests.
- Improved activity images, alert illustrations and interface details.

## Try the prototype

Download and extract the repository, then open `index.html` in a modern browser. Keep the `src` and `assets` folders alongside it.

Select **Explore demo** to load the sample Edinburgh trip. No real account or API key is required.

Suggested walkthrough:

1. Browse the alerts on Home and select **Find my Plan B**.
2. Compare alternatives and adjust the available filters.
3. Preview and confirm an itinerary change, then try Undo.
4. Open Itinerary to view and manage planned activities.
5. Explore For You and save an idea using the heart.
6. Open Profile to access saved collections and preferences.

## Run with a local server

With Node.js 18 or newer installed, open a terminal in the project folder and run:

```sh
npm run dev
```

Open **http://localhost:5510**.

No `npm install` is required. Stop the server with **Ctrl+C**.

Alternatively, with Python installed:

```sh
python3 -m http.server 5510
```

Then open the same address.

## Recommendation system

The prototype demonstrates a rule-based, context-aware activity recommender.

It filters and ranks sample alternatives using factors such as the disruption, available time, budget, selected preferences and the next itinerary activity. Suggestions include an explanation of why they fit.

The recommender uses illustrative data rather than a trained machine-learning model.

## Prototype scope

- Sign-up and login are simulated; no real account is created.
- Trips, preferences and saved ideas are stored locally in the browser.
- Alerts, activity examples, travel estimates and prices are illustrative.
- Weather, venue availability and transport disruptions are not verified through live feeds.
- For You demonstrates discovery and sharing interactions; it is not connected to a live community service.
- City search requires an internet connection.
- There are no real bookings or payments.

## Repository contents

| Path | Purpose |
| --- | --- |
| `index.html` | Application entry point |
| `src/` | Application logic and styles |
| `assets/` | Activity images and alert illustrations |
| `tests/` | Automated checks |
| `server.mjs` | Optional local development server |
| `package.json` | Run and test commands |
| `PHOTO-CREDITS.md` | Image source information |
| `report/` | HW2 report |

## Tests

Run the automated checks with:

```sh
npm test
```

## Team

- Margarita Zintrou
- Maria Arvaniti
