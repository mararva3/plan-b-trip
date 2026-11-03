"use strict";

const INTERESTS = ["Art & Culture", "Food & Coffee", "History", "Shopping", "Outdoor Walks", "Hidden Gems"];
const ENERGY = ["Low", "Medium", "High"];
const TIMES = [30, 60, 90, 120];
const WALKS = [10, 20, 30];
const MOODS = ["Relaxed", "Curious", "Cosy", "Inspired", "Foodie", "Social"];
const REASONS = [["weather", "Bad weather"], ["closed", "Place closed"], ["queue", "Long queue"], ["cancelled", "Activity cancelled"], ["tired", "Feeling tired"], ["less-time", "Less time available"]];
const IMAGE_BASE = "https://images.unsplash.com/";
const PHOTOS = {
  cafe: "photo-1554118811-1e0d58224f24",
  museum: "photo-1564399579883-451a5d44ec08",
  art: "photo-1577083552431-6e5fd01aa342",
  garden: "photo-1470252649378-9c29740c9fa8",
  library: "photo-1507842217343-583bb7270b66",
  food: "photo-1555939594-58d7cb561ad1",
  street: "photo-1519608487953-e999c86e7455",
  coast: "photo-1500375592092-40eb2168fd21",
  stone: "photo-1555993539-1732b0258235",
  rome: "photo-1552832230-c0197dd311b5",
  athens: "photo-1555993539-1732b0258235",
  hills: "photo-1470770841072-f978cf4d019e",
  shop: "photo-1441986300917-64674bd600d8",
  pottery: "photo-1578749556568-bc2c40e68b61",
  flowers: "photo-1490750967868-88aa4486c946",
  pastry: "photo-1509440159596-0249088772ff"
};
const makePhoto = (key, width = 900) => `${IMAGE_BASE}${PHOTOS[key] || PHOTOS.street}?auto=format&fit=crop&w=${width}&q=80`;
const makeActivity = (id, name, category, tags, moodTags, description, cost, duration, walk, nextTravel, indoor, energy, imageKey, available = true, queueRisk = false) => ({ id, name, category, tags, moodTags, description, cost, duration, walk, nextTravel, indoor, energy, available, queueRisk, flexible: true, image: makePhoto(imageKey), imageAlt: `Illustrative ${category.toLowerCase()} in ${id.startsWith("edin-") ? "Edinburgh" : id.startsWith("ath-") ? "Athens" : "Rome"}`, location: `A sample ${category.toLowerCase()} near the planned route.` });

const TRIP_TEMPLATES = [
  {
    id: "edinburgh-demo", destination: "Edinburgh", region: "Scotland", currency: "GBP", symbol: "£", dates: "12–15 Nov 2026", budget: 45, weather: "Showers clearing", temperature: "12°", disruptionText: "Dean Village walk rained out", coverImage: makePhoto("hills"), coverAlt: "Illustrative green Scottish landscape", currentLocation: "Grassmarket, Edinburgh", nextActivity: { name: "Lunch in Stockbridge", time: "13:00", minutesFromNow: 135 },
    preferences: { interests: ["History", "Art & Culture", "Food & Coffee"], availableTime: 120, energy: "Medium", walkingLimit: 20 }, mood: "Curious", reason: "weather",
    itinerary: [
      { id: "edin-coffee", name: "Old Town coffee", category: "Food & Coffee", time: "10:00", status: "Completed", detail: "A sample coffee stop in Edinburgh’s Old Town.", cost: 5 },
      { id: "edin-dean-walk", name: "Dean Village walk", category: "Outdoor Walks", time: "11:00", status: "Upcoming", detail: "A sample riverside walk through Dean Village.", disrupted: true, cost: 0 },
      { id: "edin-lunch", name: "Lunch in Stockbridge", category: "Food & Coffee", time: "13:00", status: "Upcoming", detail: "A fixed sample lunch plan in Stockbridge." },
      { id: "edin-gallery", name: "New Town gallery visit", category: "Art & Culture", time: "15:00", status: "Upcoming", detail: "A planned sample gallery stop." }
    ],
    alternatives: [
      makeActivity("edin-print-room", "The Printmaker’s Room", "Art & Culture", ["Art & Culture", "Hidden Gems"], ["Inspired", "Curious"], "A small fictional print studio with a quiet rotating exhibition of Scottish landscape art.", 11, 45, 7, 18, true, "Low", "art"),
      makeActivity("edin-tea-parlour", "Thistle & Teacup", "Food & Coffee", ["Food & Coffee", "Hidden Gems"], ["Cosy", "Relaxed", "Foodie"], "Settle into a fictional tearoom for a pot of tea and a small shortbread tasting.", 8, 40, 5, 16, true, "Low", "cafe"),
      makeActivity("edin-story-vault", "Old Town Story Vault", "History", ["History", "Art & Culture"], ["Curious", "Inspired"], "A compact fictional listening exhibit about the city’s layers of street history.", 14, 55, 11, 13, true, "Low", "library"),
      makeActivity("edin-flower-house", "Glasshouse Nook", "Outdoor Walks", ["Outdoor Walks", "Hidden Gems"], ["Relaxed", "Inspired"], "A warm sample conservatory with a short loop through seasonal plants.", 9, 45, 14, 17, true, "Low", "flowers"),
      makeActivity("edin-soup-counter", "Market Soup Counter", "Food & Coffee", ["Food & Coffee"], ["Foodie", "Cosy", "Social"], "A fictional indoor market counter serving a small bowl of seasonal soup.", 12, 35, 9, 12, true, "Low", "food"),
      makeActivity("edin-castle-archive", "Castle Archive Gallery", "History", ["History", "Art & Culture"], ["Curious", "Inspired"], "A sample indoor display of maps and objects from Edinburgh’s historic streets.", 18, 60, 16, 10, true, "Medium", "museum"),
      makeActivity("edin-book-corner", "Writers’ Shelf", "Shopping", ["Shopping", "Hidden Gems"], ["Cosy", "Curious"], "Browse a fictional independent bookshop’s local-writing and travel shelves.", 6, 30, 6, 17, true, "Low", "library"),
      makeActivity("edin-river-bench", "Water of Leith Pause", "Outdoor Walks", ["Outdoor Walks"], ["Relaxed", "Social"], "A short, easy riverside pause with sheltered benches along the sample route.", 0, 30, 10, 18, false, "Low", "coast"),
      makeActivity("edin-bakehouse", "Stoneground Bakehouse", "Food & Coffee", ["Food & Coffee"], ["Foodie", "Cosy", "Social"], "A fictional neighborhood bakery for a warm roll and a quick sit-down.", 7, 30, 8, 14, true, "Low", "pastry"),
      makeActivity("edin-craft-market", "Maker’s Market Hall", "Shopping", ["Shopping", "Hidden Gems"], ["Social", "Curious"], "A covered sample market of handmade paper goods, textiles, and small gifts.", 15, 50, 18, 12, true, "Medium", "shop", true, true)
    ]
  },
  {
    id: "rome-demo", destination: "Rome", region: "Italy", currency: "EUR", symbol: "€", dates: "12–15 Nov 2026", budget: 35, weather: "Light rain expected", temperature: "16°", disruptionText: "Outdoor walking tour rained out", coverImage: makePhoto("rome"), coverAlt: "Illustrative Roman Colosseum and ancient stonework", currentLocation: "Via dei Serpenti, Rome", nextActivity: { name: "Lunch in Monti", time: "13:00", minutesFromNow: 135 },
    preferences: { interests: ["Art & Culture", "Food & Coffee", "History"], availableTime: 120, energy: "Medium", walkingLimit: 20 }, mood: "Curious", reason: "weather",
    itinerary: [
      { id: "morning-coffee", name: "Morning coffee", category: "Food & Coffee", time: "10:00", status: "Completed", detail: "A gentle start at your chosen neighborhood café.", cost: 4 },
      { id: "outdoor-walking-tour", name: "Outdoor walking tour", category: "Outdoor Walks", time: "11:00", status: "Upcoming", detail: "A sample guided walk through the streets near the Roman Forum.", disrupted: true, cost: 0 },
      { id: "lunch-monti", name: "Lunch in Monti", category: "Food & Coffee", time: "13:00", status: "Upcoming", detail: "Your fixed lunch plan in the Monti neighborhood." },
      { id: "gallery-visit", name: "Gallery visit", category: "Art & Culture", time: "15:00", status: "Upcoming", detail: "Your planned afternoon gallery visit." }
    ],
    alternatives: [
      makeActivity("courtyard-gallery", "Courtyard Sketch Gallery", "Art & Culture", ["Art & Culture", "Hidden Gems"], ["Inspired", "Curious"], "A quiet, fictional gallery of contemporary Roman sketches in a small courtyard setting.", 12, 45, 8, 13, true, "Low", "art"),
      makeActivity("espresso-lab", "Espresso Tasting Room", "Food & Coffee", ["Food & Coffee", "Hidden Gems"], ["Foodie", "Cosy", "Social"], "A short guided tasting of regional espresso styles at a fictional neighborhood coffee room.", 9, 35, 6, 15, true, "Low", "cafe"),
      makeActivity("roman-models", "Rome in Miniature", "History", ["History", "Art & Culture"], ["Curious", "Inspired"], "Explore a compact indoor exhibition of detailed models from different eras of Rome.", 18, 55, 12, 10, true, "Low", "museum"),
      makeActivity("artisan-corner", "Artisan Print Corner", "Shopping", ["Shopping", "Art & Culture", "Hidden Gems"], ["Inspired", "Curious"], "Browse a small collection of locally inspired prints and handmade paper goods.", 16, 40, 9, 12, true, "Low", "shop"),
      makeActivity("covered-market", "Covered Market Bites", "Food & Coffee", ["Food & Coffee", "Hidden Gems"], ["Foodie", "Social"], "A relaxed, self-guided taste of small market bites under a covered arcade.", 22, 50, 15, 8, true, "Medium", "food", true, true),
      makeActivity("museum-of-light", "Museum of Light & Stone", "Art & Culture", ["Art & Culture", "History"], ["Curious", "Inspired"], "A compact, fictional museum pairing Roman stone fragments with contemporary light installations.", 24, 65, 17, 9, true, "Medium", "museum"),
      makeActivity("quiet-courtyard", "Quiet Courtyard Garden", "Outdoor Walks", ["Outdoor Walks", "Hidden Gems"], ["Relaxed", "Inspired"], "A small sheltered courtyard with benches and a short loop through leafy paths.", 4, 35, 7, 14, false, "Low", "garden"),
      makeActivity("forum-lookout", "Forum Viewpoint Walk", "History", ["History", "Outdoor Walks"], ["Curious", "Social"], "A short route to a fictional panoramic viewpoint with a brief guide to the surrounding ruins.", 0, 40, 11, 16, false, "Medium", "stone"),
      makeActivity("ceramics-studio", "Ceramics Studio Visit", "Art & Culture", ["Art & Culture", "Hidden Gems", "Shopping"], ["Inspired", "Curious"], "Step into a fictional artisan studio and see a small rotating display of hand-thrown ceramics.", 20, 50, 19, 11, true, "Low", "pottery"),
      makeActivity("rooftop-lemonade", "Rooftop Lemonade Stop", "Food & Coffee", ["Food & Coffee", "Outdoor Walks"], ["Foodie", "Relaxed", "Social"], "Take a seated break with a seasonal lemonade at a fictional open-air terrace.", 11, 30, 14, 17, false, "Low", "cafe"),
      makeActivity("history-audio", "Pocket History Listening Room", "History", ["History", "Art & Culture"], ["Curious", "Cosy"], "Listen to a short, seated audio story about everyday life in ancient Rome.", 8, 25, 5, 13, true, "Low", "library"),
      makeActivity("botanical-lane", "Botanical Lane Stroll", "Outdoor Walks", ["Outdoor Walks", "Hidden Gems"], ["Relaxed", "Inspired"], "Follow a gentle, short lane-side route past pocket gardens and plant-filled doorways.", 0, 30, 18, 20, false, "Medium", "garden"),
      makeActivity("closed-atelier", "Atelier Window Exhibition", "Art & Culture", ["Art & Culture", "Shopping"], ["Inspired"], "A fictional rotating display of handmade objects in a compact indoor atelier.", 14, 45, 10, 14, true, "Low", "art", false),
      makeActivity("long-queue-basilica", "Basilica Audio Stop", "History", ["History", "Art & Culture"], ["Curious", "Cosy"], "A short independent audio stop inside a fictional small basilica interpretation space.", 6, 30, 9, 15, true, "Low", "stone", true, true)
    ]
  },
  {
    id: "athens-demo", destination: "Athens", region: "Greece", currency: "EUR", symbol: "€", dates: "12–15 Nov 2026", budget: 40, weather: "Bright with clouds", temperature: "21°", disruptionText: "Acropolis hillside walk paused", coverImage: makePhoto("athens"), coverAlt: "Illustrative Acropolis architecture in Athens", currentLocation: "Plaka, Athens", nextActivity: { name: "Lunch in Plaka", time: "13:00", minutesFromNow: 135 },
    preferences: { interests: ["History", "Art & Culture", "Food & Coffee"], availableTime: 120, energy: "Medium", walkingLimit: 20 }, mood: "Curious", reason: "tired",
    itinerary: [
      { id: "ath-coffee", name: "Plaka coffee stop", category: "Food & Coffee", time: "10:00", status: "Completed", detail: "A sample coffee stop on a Plaka side street.", cost: 4 },
      { id: "ath-hill-walk", name: "Acropolis hillside walk", category: "Outdoor Walks", time: "11:00", status: "Upcoming", detail: "A sample outdoor route with views toward the Acropolis.", disrupted: true, cost: 0 },
      { id: "ath-lunch", name: "Lunch in Plaka", category: "Food & Coffee", time: "13:00", status: "Upcoming", detail: "A fixed sample lunch plan in Plaka." },
      { id: "ath-ceramics", name: "Ceramics collection visit", category: "Art & Culture", time: "15:00", status: "Upcoming", detail: "A planned sample visit to a local ceramics collection." }
    ],
    alternatives: [
      makeActivity("ath-terracotta-room", "Terracotta Study Room", "Art & Culture", ["Art & Culture", "History"], ["Inspired", "Curious"], "A fictional compact gallery tracing pottery patterns from antiquity to modern craft.", 13, 45, 7, 13, true, "Low", "pottery"),
      makeActivity("ath-honey-table", "Honey & Sesame Table", "Food & Coffee", ["Food & Coffee", "Hidden Gems"], ["Foodie", "Cosy", "Social"], "A seated sample tasting of local honey, sesame sweets, and Greek coffee.", 10, 35, 6, 14, true, "Low", "pastry"),
      makeActivity("ath-civic-archive", "Civic Stories Archive", "History", ["History", "Art & Culture"], ["Curious", "Inspired"], "A small indoor audio exhibit about daily life in historic Athens.", 8, 40, 9, 12, true, "Low", "library"),
      makeActivity("ath-shade-garden", "Olive Shade Garden", "Outdoor Walks", ["Outdoor Walks", "Hidden Gems"], ["Relaxed", "Inspired"], "A quiet sample garden with shaded benches and a short level path.", 3, 35, 8, 15, false, "Low", "garden"),
      makeActivity("ath-market-kitchen", "Agora Market Kitchen", "Food & Coffee", ["Food & Coffee"], ["Foodie", "Social"], "A fictional covered market tasting counter with small seasonal plates.", 17, 50, 14, 9, true, "Medium", "food", true, true),
      makeActivity("ath-marble-gallery", "Marble & Light Gallery", "Art & Culture", ["Art & Culture", "History"], ["Inspired", "Curious"], "A fictional indoor gallery pairing stone studies with contemporary work.", 19, 60, 16, 9, true, "Medium", "art"),
      makeActivity("ath-paper-shop", "Paper Boat Bookshop", "Shopping", ["Shopping", "Hidden Gems"], ["Cosy", "Curious"], "Browse a sample independent shop for Greek writing, postcards, and maps.", 7, 30, 5, 17, true, "Low", "library"),
      makeActivity("ath-sea-view", "Blue Steps Viewpoint", "Outdoor Walks", ["Outdoor Walks"], ["Relaxed", "Social"], "A short sample route to a breezy viewpoint with a place to sit.", 0, 30, 12, 18, false, "Low", "coast"),
      makeActivity("ath-herb-cafe", "Wild Herb Café", "Food & Coffee", ["Food & Coffee", "Hidden Gems"], ["Foodie", "Cosy"], "A fictional indoor café for a short herbal infusion and a shaded pause.", 9, 35, 10, 12, true, "Low", "cafe"),
      makeActivity("ath-ancient-maps", "Ancient Maps Cabinet", "History", ["History", "Art & Culture"], ["Curious", "Inspired"], "A compact sample display of reconstructed maps and route drawings.", 16, 55, 18, 11, true, "Medium", "museum")
    ]
  }
];

const clone = value => JSON.parse(JSON.stringify(value));
const STORAGE_KEY = "plan-b-trip-v3";
const PREVIOUS_STORAGE_KEY = "plan-b-trip-v2";
const LEGACY_KEY = "plan-b-trip-demo-v1";
const THEME_KEY = "plan-b-trip-theme";
const DEMO_NOW = 10 * 60 + 45;
const BASE_TRIPS = clone(TRIP_TEMPLATES);
const DEFAULT_PREFS = { interests: ["History", "Art & Culture", "Food & Coffee"], budget: 35, availableTime: 120, energy: "Medium", walkingLimit: 20 };

function normalizeTrip(value) {
  const trip = clone(value);
  trip.startDate ||= "2026-11-12";
  trip.endDate ||= "2026-11-15";
  trip.dates ||= fullDateRange(trip.startDate, trip.endDate);
  trip.preferences = { ...clone(DEFAULT_PREFS), ...(trip.preferences || {}) };
  trip.remainingBudget = Number.isFinite(trip.remainingBudget) ? trip.remainingBudget : trip.budget;
  trip.saved = Array.isArray(trip.saved) ? trip.saved : [];
  trip.alternatives = Array.isArray(trip.alternatives) ? trip.alternatives : [];
  trip.itinerary = Array.isArray(trip.itinerary) ? trip.itinerary : [];
  trip.challenge = { availableTime: trip.preferences.availableTime, budget: trip.remainingBudget, energy: trip.preferences.energy, ...(trip.challenge || {}) };
  trip.sort ||= "recommended";
  trip.mood ||= "Curious";
  trip.reason ||= "weather";
  trip.undo ||= null;
  return trip;
}
function freshState() { return { activeTripId: "edinburgh-demo", trips: BASE_TRIPS.map(normalizeTrip) }; }
function freshUserState() { return { activeTripId: null, trips: [], displayName: "" }; }
function normalizeProfileState(value, isDemo) {
  if (!value || !Array.isArray(value.trips)) return isDemo ? freshState() : freshUserState();
  return { activeTripId: value.trips.some(trip => trip.id === value.activeTripId) ? value.activeTripId : value.trips[0]?.id || null, trips: value.trips.map(normalizeTrip), displayName: value.displayName || "" };
}
let accountIndex = {};
function loadProfiles() {
  const initial = { demo: freshState() };
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
    if (stored?.profiles && typeof stored.profiles === "object") {
      accountIndex = stored.accountIndex && typeof stored.accountIndex === "object" ? stored.accountIndex : {};
      const profiles = {};
      for (const [id, value] of Object.entries(stored.profiles)) profiles[id] = normalizeProfileState(value, id === "demo");
      if (!profiles.demo) profiles.demo = freshState();
      return profiles;
    }
    const previous = JSON.parse(localStorage.getItem(PREVIOUS_STORAGE_KEY) || "null");
    if (previous && Array.isArray(previous.trips)) return { ...initial, demo: normalizeProfileState(previous, true) };
    const legacy = JSON.parse(localStorage.getItem(LEGACY_KEY) || "null");
    if (legacy && typeof legacy === "object") {
      const rome = initial.trips.find(trip => trip.destination === "Rome");
      rome.preferences = { ...rome.preferences, ...(legacy.preferences || {}) };
      rome.remainingBudget = Number.isFinite(legacy.remainingBudget) ? legacy.remainingBudget : rome.budget;
      rome.budget = Number.isFinite(legacy.preferences?.budget) ? legacy.preferences.budget : rome.budget;
      rome.itinerary = Array.isArray(legacy.itinerary) ? legacy.itinerary : rome.itinerary;
      rome.saved = Array.isArray(legacy.saved) ? legacy.saved : [];
      rome.reason = legacy.reason || "weather";
      rome.challenge = legacy.challenge || { availableTime: 120, budget: rome.remainingBudget, energy: rome.preferences.energy };
      rome.sort = legacy.sort || "recommended";
      rome.undo = legacy.undo || null;
      if (legacy.onboarded && !session) session = { type: "guest", profileId: "demo", displayName: "" };
      return initial;
    }
  } catch (_) { /* Keep the in-memory sample usable if storage is blocked or malformed. */ }
  return initial;
}
let session = getSession();
let profileId = session?.profileId || "demo";
let profiles = loadProfiles();
let state = normalizeProfileState(profiles[profileId], profileId === "demo");
let screen = session ? profileId !== "demo" && state.trips.length === 0 ? "first-trip" : "home" : "welcome";
let detailId = null;
let detailParent = "home";
let editingTripId = null;
let tripDetailsOrigin = "first-trip";
let selectedDayDate = null;
let editingActivityId = null;
let activityInitialSnapshot = null;
let pendingUnsavedAction = null;
let selectedPlanTripId = null;
let homeTodayTripId = null;
let modal = null;
let modalParent = null;
let modalReturnFocus = null;
let noticeText = "";
let submitLocked = false;
const app = document.getElementById("app");
const screenRoot = document.getElementById("screen");
const navRoot = document.getElementById("bottom-nav");
const overlayRoot = document.getElementById("overlay-root");
const announcer = document.getElementById("announcer");

function getSession() {
  try {
    const value = JSON.parse(sessionStorage.getItem("plan-b-trip-session") || "null");
    return value ? { ...value, profileId: value.profileId || "demo" } : null;
  } catch (_) { return null; }
}
function setSession(value) {
  session = value ? { ...value, profileId: value.profileId || "demo" } : null;
  profileId = session?.profileId || "demo";
  if (!profiles[profileId]) profiles[profileId] = profileId === "demo" ? freshState() : freshUserState();
  state = normalizeProfileState(profiles[profileId], profileId === "demo");
  try { if (value) sessionStorage.setItem("plan-b-trip-session", JSON.stringify(value)); else sessionStorage.removeItem("plan-b-trip-session"); } catch (_) { /* Session still works until this tab closes. */ }
}
function persist() {
  profiles[profileId] = clone(state);
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify({ version: 3, profiles, accountIndex })); } catch (_) { /* Keep this demo usable when storage is unavailable. */ }
}
function activeTrip() { return state.trips.find(trip => trip.id === state.activeTripId) || state.trips[0] || null; }
function money(value, trip = activeTrip()) { return `${trip.symbol}${Number(value).toFixed(0)}`; }
function escapeHTML(value) { return String(value).replace(/[&<>"']/g, character => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" })[character]); }
function shortDate(date) { return new Date(`${date}T12:00:00`).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }); }
function fullDateRange(start, end) { return `${shortDate(start)} – ${shortDate(end)}`; }
function dateToUTCDate(date) { const [year, month, day] = date.split("-").map(Number); return new Date(Date.UTC(year, month - 1, day)); }
function dateFromUTCDate(date) { return `${date.getUTCFullYear()}-${String(date.getUTCMonth() + 1).padStart(2, "0")}-${String(date.getUTCDate()).padStart(2, "0")}`; }
function datesBetween(start, end) {
  const first = dateToUTCDate(start);
  const last = dateToUTCDate(end);
  const dates = [];
  for (let cursor = first; cursor <= last; cursor = new Date(Date.UTC(cursor.getUTCFullYear(), cursor.getUTCMonth(), cursor.getUTCDate() + 1))) dates.push(dateFromUTCDate(cursor));
  return dates;
}
function dateHeading(date) { return new Intl.DateTimeFormat("en-GB", { weekday: "short", day: "numeric", month: "short", timeZone: "UTC" }).format(dateToUTCDate(date)); }
function localTodayISO() { const now = new Date(); return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`; }
function makeId(prefix) { return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`; }
function inferCategory(text) {
  const value = text.toLowerCase();
  if (/walk|garden|park|view|trail|hike|outdoor|river|beach|nature/.test(value)) return "Outdoor Walks";
  if (/cafe|coffee|lunch|dinner|food|market|bakery|tea|tasting|restaurant/.test(value)) return "Food & Coffee";
  if (/museum|gallery|art|exhibit|studio|theatre|concert/.test(value)) return "Art & Culture";
  if (/history|castle|historic|ruin|monument|tour|church|temple/.test(value)) return "History";
  if (/shop|store|market|boutique/.test(value)) return "Shopping";
  return "";
}
function activeSection() {
  if (["profile", "login", "create-account"].includes(screen)) return "profile";
  if (screen === "saved" || screen === "details" && detailParent === "saved") return "saved";
  return "home";
}
function announce(message) { announcer.textContent = ""; window.setTimeout(() => { announcer.textContent = message; }, 25); }
function icon(name) {
  const paths = {
    home: '<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1Z"/>', bookmark: '<path d="M6 4.8A1.8 1.8 0 0 1 7.8 3h8.4A1.8 1.8 0 0 1 18 4.8V21l-6-4-6 4Z"/>', person: '<circle cx="12" cy="8" r="3.5"/><path d="M5 21a7 7 0 0 1 14 0"/>', pin: '<path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>', chevron: '<path d="m7 10 5 5 5-5"/>', arrow: '<path d="m14.5 18-6-6 6-6"/>', next: '<path d="M5 12h14m-6-6 6 6-6 6"/>', check: '<path d="m5 12 4 4L19 6"/>', cloud: '<path d="M7 18h10a4 4 0 0 0 .4-8A6 6 0 0 0 6 8.8 4.6 4.6 0 0 0 7 18Z"/><path d="m9 20-1 2m6-2-1 2m6-2-1 2"/>', heart: '<path d="M20.8 8.7c0 4.2-8.8 10-8.8 10S3.2 12.9 3.2 8.7A4.2 4.2 0 0 1 11 6.4l1 1 1-1a4.2 4.2 0 0 1 7.8 2.3Z"/>', coin: '<circle cx="12" cy="12" r="9"/><path d="M15 8.5c-.6-.7-1.5-1-2.7-1-1.5 0-2.5.8-2.5 1.9 0 3 5.3 1.3 5.3 4.1 0 1.3-1.2 2.1-2.9 2.1-1.1 0-2.1-.4-2.9-1.2M12 5.5v13"/>', clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', walk: '<circle cx="13" cy="5" r="2"/><path d="m8 21 2-6 3-3 2 3 4 2M8 11l3-2 3 1 2 4M5 14l4-3"/>', spark: '<path d="m12 3 1.7 5.3L19 10l-5.3 1.7L12 17l-1.7-5.3L5 10l5.3-1.7Z"/><path d="m19 16 .8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8Z"/>', close: '<path d="m6 6 12 12M18 6 6 18"/>', relaxed: '<path d="M12 20s-7-4.3-7-9.2A3.8 3.8 0 0 1 12 8a3.8 3.8 0 0 1 7 2.8C19 15.7 12 20 12 20Z"/><path d="M8 12h2l1-2 2 4 1-2h2"/>', curious: '<circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 4.5 4.5M9.8 9a1.4 1.4 0 1 1 2.6.7c-.8.5-1.3.9-1.3 1.8m0 2.5h.01"/>', cosy: '<path d="M4 13h16v6H4zM6 13V9a3 3 0 0 1 3-3h6a3 3 0 0 1 3 3v4M7 19v2m10-2v2"/>', inspired: '<path d="M9 18h6m-5 3h4m-2-19a7 7 0 0 0-4 12.7c.8.6 1 1.1 1 1.3h6c0-.2.2-.7 1-1.3A7 7 0 0 0 12 2Z"/>', foodie: '<path d="M7 3v8m-3-8v5a3 3 0 0 0 6 0V3m-3 8v10m9-18v18m0-18c3 2 4 5 4 8h-4"/>', social: '<circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M3 20a6 6 0 0 1 12 0m1-5a5 5 0 0 1 5 5"/>', history: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', art: '<path d="M12 3a9 9 0 1 0 0 18h1.2a2 2 0 0 0 1.4-3.4 1.7 1.7 0 0 1 1.2-2.9H18a3 3 0 0 0 3-3c0-4.8-4-8.7-9-8.7Z"/><circle cx="7.5" cy="11" r=".8"/><circle cx="10" cy="7.5" r=".8"/><circle cx="15" cy="8" r=".8"/>', food: '<path d="M4 3v8m-2-8v5a2 2 0 0 0 4 0V3m-2 8v10m9-18v18m0-18c3 2 4 5 4 8h-4"/>', shop: '<path d="M4 9h16l-1 12H5L4 9Zm-1 0 2-6h14l2 6M9 9v3a3 3 0 0 0 6 0V9"/>', walkIcon: '<circle cx="13" cy="5" r="2"/><path d="m8 21 2-6 3-3 2 3 4 2M8 11l3-2 3 1 2 4M5 14l4-3"/>', plus: '<path d="M12 5v14m-7-7h14"/>', calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/>', eye: '<path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6Z"/><circle cx="12" cy="12" r="2.5"/>', eyeOff: '<path d="m3 3 18 18M10.6 6.2A10 10 0 0 1 12 6c6.5 0 10 6 10 6a15 15 0 0 1-3 3.5M6.2 6.2C3.4 8.1 2 12 2 12s3.5 6 10 6a10 10 0 0 0 3.2-.5"/>', logout: '<path d="M10 17l5-5-5-5m5 5H3m9-9h7a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-7"/>', moon: '<path d="M20.5 15.3A8.5 8.5 0 0 1 8.7 3.5 8.5 8.5 0 1 0 20.5 15.3Z"/>', sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>', alert: '<path d="M12 3 2.8 19a1.4 1.4 0 0 0 1.2 2h16a1.4 1.4 0 0 0 1.2-2Z"/><path d="M12 9v4m0 4h.01"/>'
  };
  return `<svg viewBox="0 0 24 24" aria-hidden="true">${paths[name] || paths.spark}</svg>`;
}
function applyTheme(theme) {
  const value = theme === "dark" ? "dark" : "light";
  document.documentElement.dataset.theme = value;
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", value === "dark" ? "#161C18" : "#FAF7F2");
  return value;
}
function initialTheme() {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === "light" || saved === "dark") return saved;
  } catch (_) { /* Use system appearance when storage is blocked. */ }
  return window.matchMedia?.("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}
let theme = applyTheme(initialTheme());
let themeChosen = (() => { try { return !!localStorage.getItem(THEME_KEY); } catch (_) { return false; } })();
window.matchMedia?.("(prefers-color-scheme: dark)").addEventListener?.("change", event => { if (!themeChosen) { theme = applyTheme(event.matches ? "dark" : "light"); } });
function setTheme(value) {
  theme = applyTheme(value);
  themeChosen = true;
  try { localStorage.setItem(THEME_KEY, theme); } catch (_) { /* Theme remains active for this page. */ }
  render();
}
function imgMarkup(src, alt, className = "") {
  const safeAlt = escapeHTML(alt || "Illustrative travel photo");
  return `<div class="photo-wrap ${className}"><img src="${escapeHTML(src)}" alt="${safeAlt}" loading="lazy" onerror="this.hidden=true;this.nextElementSibling.hidden=false"><div class="photo-fallback" hidden aria-hidden="true">Photo unavailable</div><span class="illustrative-label">Illustrative photo</span></div>`;
}
function moodIcon(mood) { return ({ Relaxed: "relaxed", Curious: "curious", Cosy: "cosy", Inspired: "inspired", Foodie: "foodie", Social: "social" })[mood] || "spark"; }
function selectedChips(items, selected, group) {
  return items.map(value => `<button type="button" class="choice-chip" data-action="toggle-interest" data-group="${group}" data-value="${escapeHTML(value)}" aria-pressed="${selected.includes(value)}">${icon("check")}${escapeHTML(value)}</button>`).join("");
}
function selectOptions(items, selected, suffix = "") { return items.map(value => `<option value="${escapeHTML(value)}" ${String(value) === String(selected) ? "selected" : ""}>${escapeHTML(value)}${suffix}</option>`).join(""); }
function showScreen(next) { screen = next; render(); }
function showHome() { screen = session ? "home" : "setup"; render(); }
function navTo(section) {
  if (section === "home") { if (!session) setSession({ type: "guest", displayName: "" }); screen = session ? "home" : "setup"; }
  else screen = section;
  detailId = null;
  detailParent = section;
  render();
}
function openModal(type, trigger) {
  modalReturnFocus = trigger || document.activeElement;
  modalParent = null;
  modal = type;
  renderModal();
  overlayRoot.querySelector("[data-dialog-focus]")?.focus();
}
function openAddTrip(trigger) {
  modalParent = { type: modal, returnFocus: modalReturnFocus };
  modalReturnFocus = trigger;
  modal = "add-trip";
  renderModal();
  overlayRoot.querySelector("[data-dialog-focus]")?.focus();
}
function closeModal(restoreParent = true) {
  if (restoreParent && modal === "add-trip" && modalParent) {
    const parent = modalParent;
    modalParent = null;
    modal = parent.type;
    modalReturnFocus = parent.returnFocus;
    renderModal();
    overlayRoot.querySelector('[data-action="open-add-trip"]')?.focus();
    return;
  }
  modal = null;
  modalParent = null;
  overlayRoot.innerHTML = "";
  if (modalReturnFocus?.isConnected) modalReturnFocus.focus();
}
function optionTime(value) { return `${value} min`; }
function renderHeader() {
  const trip = activeTrip();
  return `<header class="topbar"><a class="wordmark" href="#" data-action="home" aria-label="PlanB Trip Home"><span class="brand-mark" aria-hidden="true">${icon("spark")}</span><span>PlanB Trip</span></a><button type="button" class="trip-switcher" data-action="open-trips" aria-haspopup="dialog"><span class="trip-pin">${icon("pin")}</span><span>${escapeHTML(trip?.destination || "Select trip")}</span>${icon("chevron")}</button></header>`;
}
function renderWelcome() {
  return `<section class="welcome screen-section"><div class="welcome-art" aria-hidden="true"><svg class="route-line" viewBox="0 0 170 100"><path d="M18 23c27 2 16 36 49 34s24-28 47-20 15 35 38 39"/></svg><span class="trip-pin pin-a">${icon("pin")}</span><span class="trip-pin pin-b">${icon("spark")}</span></div><p class="eyebrow">A flexible travel companion</p><h1>Plans change. Your trip goes on.</h1><p class="page-lead">Make your plans. We’ll help when they change.</p><div class="welcome-actions"><button class="button button-primary button-full" data-action="open-create">Create account</button><button class="button button-secondary button-full" data-action="open-login">Log in</button></div><button class="text-button explore-link" data-action="explore-demo">Explore demo</button></section>`;
}
function renderSetup() {
  const trip = activeTrip();
  return `${noticeText ? `<div class="success-note" role="status">${escapeHTML(noticeText)}</div>` : ""}<p class="eyebrow">Trip setup · ${escapeHTML(trip.destination)}</p><h1>Make today yours</h1><p class="page-lead">Choose what matters and we’ll shape a backup around your day.</p><form id="setup-form"><fieldset class="field-set"><legend>Your interests</legend><p class="field-hint">Choose at least one</p><div class="choice-row">${selectedChips(INTERESTS, trip.preferences.interests, "interests")}</div><p class="form-error" data-error="interests" role="alert"></p></fieldset><div class="form-grid"><label class="field"><span>Remaining activity budget · per person</span><input name="budget" type="number" min="0" max="200" value="${trip.remainingBudget}" required></label><label class="field"><span>Available time</span><select name="availableTime">${selectOptions(TIMES, trip.preferences.availableTime, " minutes")}</select></label><label class="field"><span>Energy level</span><select name="energy">${selectOptions(ENERGY, trip.preferences.energy)}</select></label><label class="field"><span>Maximum walking time</span><select name="walkingLimit">${selectOptions(WALKS, trip.preferences.walkingLimit, " min")}</select></label></div><button class="button button-primary button-full" type="submit">Show my itinerary ${icon("next")}</button></form>`;
}
function renderFirstTrip() {
  const firstName = session?.displayName?.trim().split(/\s+/)[0] || "";
  return `${noticeText ? `<div class="success-note" role="status">${escapeHTML(noticeText)}</div>` : ""}<button class="back-link" data-action="auth-back">${icon("arrow")}Back</button><p class="eyebrow">Your first trip</p><h1>Where are we heading${firstName ? `, ${escapeHTML(firstName)}` : ""}?</h1><p class="page-lead">Start with a destination. You can work out the details as you go.</p><div class="welcome-art" aria-hidden="true"><svg class="route-line" viewBox="0 0 170 100"><path d="M18 23c27 2 16 36 49 34s24-28 47-20 15 35 38 39"/></svg><span class="trip-pin pin-a">${icon("pin")}</span><span class="trip-pin pin-b">${icon("spark")}</span></div><button class="button button-primary button-full" data-action="new-trip">Add your first trip ${icon("next")}</button>`;
}
function renderTripDetails() {
  const editing = state.trips.find(trip => trip.id === editingTripId);
  const values = editing || {};
  return `<button class="back-link" data-action="back-flow">${icon("arrow")}Back</button><p class="eyebrow">Trip details</p><h1>${editing ? "Edit trip details" : "A few trip details"}</h1><p class="page-lead">Choose one of the sample destinations supported in this prototype.</p><form id="trip-details-form"><label class="field"><span>Trip name</span><input name="name" maxlength="70" value="${escapeHTML(values.name || "")}" placeholder="A weekend away" required></label><label class="field"><span>Destination</span><select name="destination" required>${TRIP_TEMPLATES.map(template => `<option value="${template.destination}" ${values.destination === template.destination ? "selected" : ""}>${template.destination}, ${template.region}</option>`).join("")}</select></label><div class="form-grid"><label class="field"><span>Start date</span><input type="date" name="startDate" value="${escapeHTML(values.startDate || "")}" required></label><label class="field"><span>End date</span><input type="date" name="endDate" value="${escapeHTML(values.endDate || "")}" required></label></div><label class="field"><span>Number of travelers</span><input type="number" name="travelers" min="1" max="20" step="1" value="${values.travelers || 1}" required></label><p class="form-error" data-error="trip-details" role="alert"></p><p class="form-note">Destination activities and recommendations use sample data. This prototype does not provide live worldwide trip data.</p><button class="button button-primary button-full" type="submit">Build my itinerary ${icon("next")}</button></form>`;
}
function tripDays(trip) { return Array.isArray(trip.days) ? trip.days : []; }
function getSelectedDay(trip = activeTrip()) {
  if (!trip) return null;
  const days = tripDays(trip);
  if (!days.some(day => day.date === selectedDayDate)) selectedDayDate = days[0]?.date || null;
  return days.find(day => day.date === selectedDayDate) || days[0] || null;
}
function activityEndMinutes(activity) {
  const [hours, minutes] = String(activity.startTime || "00:00").split(":").map(Number);
  return hours * 60 + minutes + Number(activity.duration || 0);
}
function displayActivityTime(activity) {
  const [hours, minutes] = activity.startTime.split(":").map(Number);
  const end = activityEndMinutes(activity);
  return `${displayClock(hours * 60 + minutes)}–${displayClock(end === 1440 ? 0 : end)}`;
}
function sortedDayActivities(day) { return [...(day?.activities || [])].sort((a, b) => a.startTime.localeCompare(b.startTime)); }
function renderDaySelector(trip) {
  return `<div class="day-selector" role="tablist" aria-label="Trip days">${tripDays(trip).map((day, index) => `<button class="day-tab ${day.date === selectedDayDate ? "active" : ""}" role="tab" aria-selected="${day.date === selectedDayDate}" data-action="select-day" data-date="${day.date}"><strong>Day ${index + 1}</strong><span>${dateHeading(day.date)}</span><small>${day.activities.length} ${day.activities.length === 1 ? "activity" : "activities"}</small></button>`).join("")}</div>`;
}
function renderManualActivity(activity) {
  return `<article class="manual-activity"><div class="manual-activity-time"><strong>${escapeHTML(displayActivityTime(activity))}</strong><span>${activity.duration} min</span></div><div class="manual-activity-body"><h3>${escapeHTML(activity.name)}${activity.planB ? '<span class="plan-b-label">Plan B</span>' : ""}${activity.fixedBooking ? '<span class="fixed-badge">Fixed booking</span>' : ""}</h3><p>${escapeHTML(activity.location)}</p>${activity.notes ? `<small>${escapeHTML(activity.notes)}</small>` : ""}<div class="activity-actions"><button class="text-button" data-action="edit-activity" data-id="${escapeHTML(activity.id)}">Edit</button><button class="text-button destructive-text" data-action="delete-activity" data-id="${escapeHTML(activity.id)}">Delete</button></div></div></article>`;
}
function renderBuilder() {
  const trip = activeTrip();
  const day = getSelectedDay(trip);
  return `<button class="back-link" data-action="back-flow">${icon("arrow")}Back to trip</button><p class="eyebrow">${escapeHTML(trip.name)} · ${escapeHTML(trip.destination)}</p><h1>Build your itinerary</h1><p class="page-lead">Add what you know. Leave room for what comes next.</p>${renderDaySelector(trip)}<section class="day-plan"><div class="section-heading"><h2>${day ? `Day ${trip.days.indexOf(day) + 1} · ${escapeHTML(dateHeading(day.date))}` : "Trip days"}</h2><span>${day?.activities.length || 0} activities</span></div>${day?.activities.length ? `<div class="manual-activity-list">${sortedDayActivities(day).map(renderManualActivity).join("")}</div>` : `<div class="day-empty"><h3>No plans yet. Add an activity or leave this day open.</h3></div>`}<button class="button button-secondary button-full" data-action="add-activity">${icon("plus")}Add activity</button></section><div class="button-stack"><button class="button button-primary button-full" data-action="review-trip">Review trip ${icon("next")}</button><button class="button button-quiet button-full" data-action="finish-later">Finish later</button></div>`;
}
function renderAddActivity() {
  const trip = activeTrip();
  const day = getSelectedDay(trip);
  const existing = editingActivityId ? day?.activities.find(activity => activity.id === editingActivityId) : null;
  const value = existing || {};
  activityInitialSnapshot = JSON.stringify({ name: value.name || "", location: value.location || "", startTime: value.startTime || "09:00", duration: String(value.duration || ""), cost: value.cost == null ? "" : String(value.cost), notes: value.notes || "", fixedBooking: !!value.fixedBooking });
  return `<button class="back-link" data-action="cancel-activity">${icon("arrow")}Back to ${escapeHTML(dateHeading(day?.date || trip.startDate))}</button><p class="eyebrow">${escapeHTML(trip.destination)} · ${escapeHTML(dateHeading(day?.date || trip.startDate))}</p><h1>${existing ? "Edit activity" : "Add activity"}</h1><form id="activity-form" novalidate><label class="field"><span>Activity name</span><input name="name" maxlength="90" value="${escapeHTML(value.name || "")}" required></label><label class="field"><span>Location</span><input name="location" maxlength="120" value="${escapeHTML(value.location || "")}" required></label><div class="form-grid"><label class="field"><span>Start time</span><input type="time" name="startTime" value="${escapeHTML(value.startTime || "09:00")}" required></label><label class="field"><span>Duration in minutes</span><input type="number" name="duration" min="1" max="1439" step="1" value="${value.duration || ""}" required></label></div><label class="field"><span>Estimated cost per person (${escapeHTML(trip.symbol)})</span><input type="number" name="cost" min="0" step="0.01" value="${value.cost == null ? "" : escapeHTML(value.cost)}" placeholder="Leave blank if unknown"></label><label class="field"><span>Notes</span><textarea name="notes" rows="3" maxlength="240">${escapeHTML(value.notes || "")}</textarea></label><label class="fixed-toggle"><input type="checkbox" name="fixedBooking" ${value.fixedBooking ? "checked" : ""}><span><strong>Fixed booking</strong><small>Keep this time reserved when adjusting your plans.</small></span></label><p class="form-error" data-error="activity" role="alert"></p><p class="form-note">Activities must end by midnight. Walking estimates are sample-only and may not reflect your entered location.</p><div class="button-stack"><button class="button button-primary button-full" type="submit">Save activity</button><button class="button button-quiet button-full" type="button" data-action="cancel-activity">Cancel</button></div></form>`;
}
function renderReview() {
  const trip = activeTrip();
  const knownPerPerson = tripDays(trip).flatMap(day => day.activities).reduce((sum, item) => sum + (Number.isFinite(item.cost) ? item.cost : 0), 0);
  const unknownCount = tripDays(trip).flatMap(day => day.activities).filter(item => item.cost == null).length;
  return `<button class="back-link" data-action="back-flow">${icon("arrow")}Back to itinerary</button><p class="eyebrow">${escapeHTML(trip.destination)} · ${escapeHTML(trip.dates)}</p><h1>Your trip at a glance</h1><div class="trip-summary card"><strong>${escapeHTML(trip.name)}</strong><span>${escapeHTML(trip.destination)} · ${escapeHTML(trip.dates)}</span><span>${trip.travelers} ${trip.travelers === 1 ? "traveler" : "travelers"}</span><button class="text-button" data-action="edit-trip-details">Edit trip details</button></div><div class="review-days">${tripDays(trip).map((day, index) => `<section class="review-day"><div class="section-heading"><h2>Day ${index + 1} · ${escapeHTML(dateHeading(day.date))}</h2><button class="text-button" data-action="review-day" data-date="${day.date}">Add activity</button></div>${day.activities.length ? sortedDayActivities(day).map(activity => `<div class="review-activity"><strong>${escapeHTML(displayActivityTime(activity))} · ${escapeHTML(activity.name)}</strong><span>${escapeHTML(activity.location)}${activity.fixedBooking ? ' · Fixed booking' : ""}</span></div>`).join("") : '<p class="open-day">Open day</p>'}</section>`).join("")}</div><section class="cost-summary"><h2>Known estimated costs</h2><p>${escapeHTML(trip.symbol)}${knownPerPerson.toFixed(2)} per person · ${escapeHTML(trip.symbol)}${(knownPerPerson * trip.travelers).toFixed(2)} group estimate</p>${unknownCount ? `<small>${unknownCount} activity cost${unknownCount === 1 ? " is" : "s are"} unknown and excluded.</small>` : ""}</section><div class="button-stack"><button class="button button-primary button-full" data-action="save-trip-home">Save trip &amp; go home ${icon("next")}</button><button class="button button-secondary button-full" data-action="back-builder">Continue adding activities</button></div>`;
}
function renderTripDashboard() {
  const trip = activeTrip();
  if (trip?.isManual) {
    const hasActivities = tripDays(trip).some(day => day.activities.length);
    const planB = hasActivities ? `<button class="button button-quiet button-full" data-action="choose-plan-target">Find my Plan B</button>` : `<div class="empty-state compact-empty"><h2>Add an activity to find alternatives if your plans change.</h2><button class="button button-secondary button-full" data-action="continue-planning">Add activity</button></div>`;
    return `${trip.undo ? `<div class="confirmation">${icon("check")}<span>Your day is back on track.</span><button class="text-button" data-action="undo">Undo</button></div>` : ""}<button class="back-link" data-action="back-home">${icon("arrow")}Back to trips</button><p class="eyebrow">${escapeHTML(trip.dates)} · ${trip.planningStatus === "in-progress" ? "In progress" : "Saved trip"}</p><h1>${escapeHTML(trip.name)}</h1><p class="page-lead">${escapeHTML(trip.destination)} · ${trip.travelers} ${trip.travelers === 1 ? "traveler" : "travelers"}</p><div class="trip-dashboard-days">${tripDays(trip).map((day, index) => `<section class="dashboard-day-card"><button class="dashboard-day" data-action="continue-day" data-date="${day.date}"><span><strong>Day ${index + 1} · ${escapeHTML(dateHeading(day.date))}</strong><small>${day.activities.length ? `${day.activities.length} ${day.activities.length === 1 ? "activity" : "activities"}` : "Open day"}</small></span>${icon("next")}</button>${day.activities.length ? `<div class="manual-activity-list">${sortedDayActivities(day).map(renderManualActivity).join("")}</div>` : ""}</section>`).join("")}</div><div class="button-stack"><button class="button button-primary button-full" data-action="continue-planning">Continue planning</button><button class="button button-secondary button-full" data-action="review-trip">Review trip</button>${planB}</div>`;
  }
  return renderToday();
}
function renderPlanBContext() {
  const trip = activeTrip();
  const selectedDay = getSelectedDay(trip);
  const activities = trip?.isManual ? selectedDay?.activities || [] : trip?.itinerary || [];
  return `<button class="back-link" data-action="back-home">${icon("arrow")}Back</button><p class="eyebrow">Plan B · ${escapeHTML(trip?.destination || "Choose a trip")}</p><h1>What changed?</h1><p class="page-lead">Choose the trip, day, and activity you want to adapt.</p><form id="plan-target-form"><label class="field"><span>Trip</span><select name="tripId">${state.trips.map(item=>`<option value="${escapeHTML(item.id)}" ${item.id===trip?.id?"selected":""}>${escapeHTML(item.name || item.destination)}</option>`).join("")}</select></label>${trip?.isManual ? `<label class="field"><span>Day</span><select name="targetDate">${trip.days.map(day=>`<option value="${day.date}" ${day.date===selectedDay?.date?"selected":""}>${escapeHTML(dateHeading(day.date))}</option>`).join("")}</select></label>` : ""}<label class="field"><span>Affected activity</span><select name="activityId">${activities.map(activity=>`<option value="${escapeHTML(activity.id)}">${escapeHTML(activity.name)}</option>`).join("")}</select></label><p class="form-error" data-error="plan-target" role="alert"></p><button class="button button-primary button-full" type="submit" ${activities.length?"":"disabled"}>Continue</button></form>`;
}
function disruptedActivity(trip = activeTrip()) {
  const replacement = trip.itinerary.find(item => item.planB && item.originalActivity);
  if (replacement) return replacement.originalActivity;
  return trip.itinerary.find(item => item.disrupted || item.planB) || trip.itinerary[1];
}
function renderDemoHomeContent() {
  const trip = activeTrip();
  const affected = disruptedActivity(trip);
  const activityImage = trip.disruptionImage || trip.coverImage;
  const moodChips = MOODS.map(mood => `<button class="mood-chip ${trip.mood === mood ? "selected" : ""}" data-action="set-mood" data-value="${mood}" aria-pressed="${trip.mood === mood}">${icon(moodIcon(mood))}<span>${mood}</span></button>`).join("");
  return `<section class="home-hero"><p class="eyebrow">${escapeHTML(trip.destination)} · ${escapeHTML(trip.dates)}</p><h1><span class="underline-word">Plans<svg aria-hidden="true" viewBox="0 0 120 12"><path d="M3 8C32 2 78 3 116 6"/></svg></span> changed <span class="heading-strokes" aria-hidden="true"><i></i><i></i><i></i></span>?</h1><p class="hero-subtitle">Your next best moment starts here.</p></section><article class="disruption-card"><span class="disruption-icon">${icon(trip.weather.toLowerCase().includes("rain") || trip.weather.toLowerCase().includes("shower") ? "cloud" : "alert")}</span><div class="disruption-copy"><span class="eyebrow">A change of plan</span><strong>${escapeHTML(trip.disruptionText || affected?.name || "Plans changed")}</strong><button class="text-button" data-action="update-disruption">Update disruption</button></div>${imgMarkup(activityImage, affected?.imageAlt || `Illustrative view in ${trip.destination}`, "disruption-photo")}</article><button class="button button-primary plan-button" data-action="find-plan">${icon("spark")}<span>Find my Plan B</span>${icon("next")}</button><section class="mood-section"><div class="section-heading"><h2>What’s your mood?</h2><span>Changes your ranking</span></div><div class="mood-grid">${moodChips}</div></section><div class="destination-photo">${imgMarkup(trip.coverImage, trip.coverAlt, "destination-image")}<div class="photo-caption"><span>Today in ${escapeHTML(trip.destination)}</span><small>Illustrative destination photo</small></div></div><div class="home-actions"><button class="button button-secondary button-full" data-action="view-itinerary">View today’s itinerary ${icon("next")}</button></div>`;
}
function renderHome() {
  if (profileId !== "demo") return renderManualHome();
  const today = localTodayISO();
  const scheduledToday = state.trips.filter(trip => trip.startDate <= today && trip.endDate >= today);
  const tripCards = `<div class="my-trip-list">${state.trips.map(trip => `<article class="my-trip-card">${imgMarkup(trip.coverImage, trip.coverAlt, "my-trip-photo")}<div class="my-trip-copy"><p class="activity-category">${escapeHTML(trip.destination)} · ${escapeHTML(trip.dates)}</p><h2>${escapeHTML(trip.name || trip.destination)}</h2><p>${trip.itinerary.length} sample activities · Demo itinerary</p><button class="button button-secondary" data-action="open-trip" data-id="${escapeHTML(trip.id)}">Open trip</button></div></article>`).join("")}</div>`;
  const todayPlan = scheduledToday.length ? `<p>${escapeHTML(scheduledToday[0].destination)} · ${escapeHTML(dateHeading(today))}</p><p class="open-day">Sample itinerary available in the trip view.</p>` : `<p>No trip scheduled for today.</p>`;
  return `<section class="demo-my-trips"><div class="section-heading"><h1>My trips</h1><button class="text-button" data-action="new-trip">Add trip</button></div>${tripCards}</section><section class="home-today"><div class="section-heading"><h2>Today’s plan</h2></div>${todayPlan}</section>${renderDemoHomeContent()}`;
}
function renderTimeline(item) {
  const isComplete = item.status === "Completed";
  return `<article class="timeline-item ${isComplete ? "completed" : ""}"><span class="timeline-dot" aria-hidden="true"></span><div class="activity-main"><div class="activity-time">${escapeHTML(item.time)}${item.endTime ? `–${escapeHTML(item.endTime)}` : ""} · ${escapeHTML(item.status)}</div><p class="activity-name">${escapeHTML(item.name)}${item.planB ? '<span class="plan-b-label">Plan B</span>' : ""}</p><p class="activity-meta">${escapeHTML(item.category || "Planned activity")}</p><div class="activity-actions"><button class="text-button" data-action="activity-details" data-id="${escapeHTML(item.id)}">View details</button>${item.disrupted ? `<button class="button button-primary button-small" data-action="find-plan">Find a Plan B</button>` : ""}</div></div></article>`;
}
function renderToday() {
  const trip = activeTrip();
  return `<p class="eyebrow">${escapeHTML(trip.destination)} · ${escapeHTML(trip.dates)}</p><h1>Your day in ${escapeHTML(trip.destination)}</h1><p class="page-lead">A considered plan, with room to adapt.</p><div class="weather-strip"><div class="weather-main"><span class="weather-icon">${icon("cloud")}</span><div><p class="weather-title">${escapeHTML(trip.weather)}</p><p class="weather-caption">Sample forecast · ${escapeHTML(trip.temperature)}</p></div></div><span class="weather-temp">${escapeHTML(trip.symbol)}${trip.remainingBudget} left</span></div><div class="budget-strip"><span>Activity budget remaining · per person</span><strong>${money(trip.remainingBudget, trip)}</strong></div><div class="notice">${icon("alert")}<span>${escapeHTML(trip.disruptionText)}. Weather and availability are sample data.</span></div>${trip.undo ? `<div class="confirmation">${icon("check")}<span>Your day is back on track.</span></div><div class="undo-row"><span>Replacement added to your plan.</span><button class="text-button" data-action="undo">Undo</button></div>` : ""}<div class="section-heading"><h2>Today’s itinerary</h2><span>Current time · 10:45 am</span></div><div class="timeline">${trip.itinerary.map(renderTimeline).join("")}</div>`;
}
function renderChange() {
  const trip = activeTrip();
  const target = recommendationTarget(trip);
  const categorySelect = trip.isManual && target?.userCreated && !targetCategory(target, trip) ? `<label class="field"><span>What kind of activity is this?</span><select id="target-category"><option value="">Choose a category</option>${INTERESTS.map(item=>`<option value="${escapeHTML(item)}">${escapeHTML(item)}</option>`).join("")}</select><p class="form-error" id="target-category-error" role="alert"></p></label>` : "";
  return `<button class="back-link" data-action="back-home">${icon("arrow")}Back</button><p class="eyebrow">Adapt ${escapeHTML(target?.name || "this activity")}</p><h1>What changed?</h1><p class="page-lead">We’ll keep the rest of your ${escapeHTML(trip.destination)} day in place.</p><fieldset class="field-set"><legend>Choose the closest match</legend><div class="reason-list">${REASONS.map(([value, label]) => `<label class="reason-option"><input type="radio" name="reason" value="${value}" ${trip.reason === value ? "checked" : ""}><span>${label}</span></label>`).join("")}</div></fieldset>${categorySelect}<div class="form-grid"><label class="field"><span>Available time</span><select id="change-time">${selectOptions(TIMES, trip.challenge?.availableTime || trip.preferences.availableTime, " min")}</select></label><label class="field"><span>Remaining budget · per person</span><input id="change-budget" type="number" min="0" max="200" value="${trip.remainingBudget}"></label><label class="field"><span>Energy level</span><select id="change-energy">${selectOptions(ENERGY, trip.preferences.energy)}</select></label></div>${trip.isManual ? `<p class="form-note">Travel estimates are sample-only. Replacing an activity will not cancel a real booking or issue a refund.</p>` : ""}<button class="button button-primary button-full" data-action="find-alternatives">Find alternatives ${icon("next")}</button>`;
}
function energyRank(value) { return ENERGY.indexOf(value); }
function recommendationTarget(trip = activeTrip()) {
  const targetId = trip.recommendationTargetId;
  if (targetId) {
    const current = trip.itinerary.find(item => item.id === targetId);
    if (current) return current;
    const replacement = trip.itinerary.find(item => item.replacementFor === targetId && item.originalActivity);
    if (replacement) return replacement.originalActivity;
  }
  return disruptedActivity(trip);
}
function targetCategory(target, trip = activeTrip()) { return target?.category || trip?.recommendationCategory || ""; }
function targetTags(target, trip = activeTrip()) {
  if (!target) return [];
  const category = targetCategory(target, trip);
  const tags = Array.isArray(target.tags) && target.tags.length ? [...target.tags] : [category].filter(Boolean);
  if (category === "Outdoor Walks") tags.push("History", "Hidden Gems");
  return [...new Set(tags)];
}
function reasonLabel(reason) { return ({ weather: "Rain", closed: "Place closed", queue: "Long queue", cancelled: "Activity cancelled", tired: "Feeling tired", "less-time": "Less time" })[reason] || "Plans changed"; }
function eligibleActivities(trip = activeTrip()) {
  const slot = recommendationTarget(trip);
  const already = new Set(trip.itinerary.map(item => item.id));
  return trip.alternatives.filter(activity => activity.available && !already.has(activity.id) && activity.cost <= Number(trip.challenge?.budget ?? trip.remainingBudget) && activity.walk <= Number(trip.preferences.walkingLimit) && activity.walk + activity.duration + activity.nextTravel <= Number(trip.challenge?.availableTime ?? trip.preferences.availableTime) && activity.walk + activity.duration + activity.nextTravel <= trip.nextActivity.minutesFromNow && (!trip.isManual || itemStartMinutes(slot) + activity.walk + activity.duration <= 1440));
}
function scoreActivity(activity, trip = activeTrip()) {
  const target = recommendationTarget(trip);
  const targetCategoryValue = targetCategory(target, trip);
  const relatedTags = targetTags(target, trip).filter(tag => activity.tags.includes(tag));
  let score = activity.tags.filter(tag => trip.preferences.interests.includes(tag)).length * 5;
  score += relatedTags.length * 10;
  if (targetCategoryValue === activity.category) score += trip.reason === "weather" && targetCategoryValue === "Outdoor Walks" ? (activity.indoor ? 18 : -6) : 14;
  if (trip.reason === "weather" && targetCategoryValue === "Outdoor Walks" && activity.indoor && relatedTags.length) score += 8;
  if (activity.moodTags.some(mood => (target?.moodTags || []).includes(mood))) score += 4;
  if (trip.reason === "weather") score += activity.indoor ? 9 : -4;
  if (trip.reason === "queue") score += activity.queueRisk ? -4 : 5;
  if (trip.reason === "closed" || trip.reason === "cancelled") score += activity.flexible ? 4 : -2;
  if (trip.reason === "tired") score += (2 - energyRank(activity.energy)) * 4 - activity.walk * .18;
  if (trip.reason === "less-time") score += (120 - activity.duration) * .11;
  if (energyRank(activity.energy) <= energyRank(trip.preferences.energy)) score += (2 - energyRank(activity.energy)) * 1.4;
  score += Math.max(0, 20 - activity.walk) * .12;
  if (activity.moodTags.includes(trip.mood)) score += 15;
  if (trip.mood === "Relaxed" && activity.energy === "Low") score += 6;
  if (trip.mood === "Cosy" && activity.indoor) score += 4;
  return score;
}
function getResults(trip = activeTrip()) {
  const list = eligibleActivities(trip);
  if (trip.sort === "cost") return list.sort((a, b) => a.cost - b.cost || scoreActivity(b, trip) - scoreActivity(a, trip));
  if (trip.sort === "closest") return list.sort((a, b) => a.walk - b.walk || scoreActivity(b, trip) - scoreActivity(a, trip));
  return list.sort((a, b) => scoreActivity(b, trip) - scoreActivity(a, trip) || a.cost - b.cost);
}
function reasonText(activity, trip = activeTrip()) {
  const target = recommendationTarget(trip);
  const category = targetCategory(target, trip);
  const match = activity.tags.filter(tag => trip.preferences.interests.includes(tag));
  let suitability;
  if (trip.reason === "weather" && category === "Outdoor Walks") suitability = activity.indoor && targetTags(target, trip).some(tag => activity.tags.includes(tag)) ? "Enjoy a nature- or discovery-focused visit indoors while avoiding the rain" : activity.indoor ? "Step inside for a local discovery while avoiding the rain" : "Keep to an outdoor alternative if the weather clears";
  else if (trip.reason === "weather") suitability = activity.indoor ? "Choose an indoor stop for the sample rainy forecast" : "Consider this outdoor option if the weather clears";
  else if (trip.reason === "tired") suitability = activity.energy === "Low" ? "Take a low-effort pause at an easier pace" : `Try a ${activity.energy.toLowerCase()}-effort alternative`;
  else if (trip.reason === "less-time") suitability = `${activity.duration} minutes on site suits your shorter window`;
  else if (trip.reason === "queue") suitability = activity.queueRisk ? "This sample stop may also be busy" : "Choose a flexible stop without a sample queue risk";
  else suitability = "Choose a separate available sample venue";
  const walkText = trip.isManual ? `with a sample walk estimate of about ${activity.walk} minutes` : `${activity.walk} minutes away`;
  const timingText = trip.nextActivity.name === "No later activity that day" ? "for the open remainder of the day" : `with time to reach ${trip.nextActivity.name}`;
  return `${suitability}${target ? ` as an alternative to ${target.name}` : ""}; within your ${money(trip.challenge?.budget ?? trip.remainingBudget, trip)} budget, ${walkText}, ${timingText}${match.length ? `; matches ${match.slice(0, 2).join(" and ")}` : ""}.`;
}
function renderActivityCard(activity, index, mode = "results") {
  const trip = activeTrip();
  const saved = trip.saved.includes(activity.id);
  const manualTarget = trip.isManual && recommendationTarget(trip)?.userCreated;
  const walkingMetric = manualTarget ? `~${activity.walk} min sample walk` : `${activity.walk} min walk`;
  return `<article class="activity-card"><div class="activity-photo">${imgMarkup(activity.image, activity.imageAlt)}<button class="heart-button ${saved ? "saved" : ""}" data-action="toggle-saved" data-id="${escapeHTML(activity.id)}" aria-label="${saved ? "Remove" : "Save"} ${escapeHTML(activity.name)}" aria-pressed="${saved}">${icon("heart")}</button>${mode === "results" && index === 0 && trip.sort === "recommended" ? '<span class="best-label">Best fit</span>' : ""}</div><div class="activity-card-body"><p class="activity-category">${escapeHTML(activity.category)} · ${activity.indoor ? "Indoors" : "Outdoors"}</p><h2>${escapeHTML(activity.name)}</h2><div class="metric-row"><span class="metric">${icon("coin")}${money(activity.cost, trip)}</span><span class="metric">${icon("walk")}${walkingMetric}</span><span class="metric">${icon("clock")}${activity.duration} min</span></div>${mode === "results" ? `<div class="why-fit"><strong>Why it fits</strong><p>${escapeHTML(reasonText(activity, trip))}</p></div>` : ""}<div class="result-actions"><button class="button button-secondary button-full" data-action="details" data-id="${escapeHTML(activity.id)}">View details</button>${mode === "saved" ? `<button class="text-button remove-save" data-action="remove-saved" data-id="${escapeHTML(activity.id)}">Remove</button>` : ""}</div></div></article>`;
}
function renderRecommendations() {
  const trip = activeTrip();
  const target = recommendationTarget(trip);
  const results = getResults(trip);
  const indoor = trip.reason === "weather";
  return `<button class="back-link" data-action="back-home">${icon("arrow")}Back</button><p class="eyebrow">${escapeHTML(trip.destination)} · Your changed plan</p><h1 class="accent-heading">A new plan for your day<svg aria-hidden="true" viewBox="0 0 48 32"><path d="M25 3v8m-4-4h8M8 20v6m-3-3h6M39 17v8m-4-4h8"/></svg></h1><p class="recommendation-context">Alternatives to ${escapeHTML(target?.name || "your affected activity")}</p><div class="constraint-chips"><span>${escapeHTML(reasonLabel(trip.reason))}</span><span>Under ${money(trip.challenge.budget, trip)}</span><span>${trip.challenge.availableTime} min</span><span>${trip.preferences.walkingLimit} min walk max</span>${indoor ? "<span>Indoors preferred</span>" : ""}<span>${trip.mood}</span></div><button class="text-button reason-edit" data-action="change-reason">Change reason</button><div class="results-tools"><span>${results.length} ${results.length === 1 ? "option" : "options"} fit your constraints</span><label>Sort <select id="sort-results"><option value="recommended" ${trip.sort === "recommended" ? "selected" : ""}>Recommended</option><option value="cost" ${trip.sort === "cost" ? "selected" : ""}>Lowest cost</option><option value="closest" ${trip.sort === "closest" ? "selected" : ""}>Closest</option></select></label></div>${results.length ? `<div class="activity-grid">${results.map((activity, index) => renderActivityCard(activity, index)).join("")}</div>` : `<div class="empty-state"><span class="empty-icon">${icon("spark")}</span><h2>No options fit just yet</h2><p>Nothing in the sample list fits your current time, budget, and walking limits.</p><div class="empty-actions"><button class="button button-secondary button-full" data-action="increase-budget">Increase budget by ${money(10, trip)}</button><button class="button button-secondary button-full" data-action="extend-walk">Extend walking limit</button><button class="button button-quiet button-full" data-action="open-setup">Edit preferences</button></div></div>`}<button class="button button-quiet button-full" data-action="open-setup">Adjust preferences</button>`;
}
function findActivity(id, trip = activeTrip()) { return trip.alternatives.find(activity => activity.id === id); }
function factsFor(activity, trip) {
  const target = recommendationTarget(trip);
  const facts = [];
  if (target) facts.push(`Selected as a replacement for ${target.name} after ${reasonLabel(trip.reason).toLowerCase()}.`);
  const matches = activity.tags.filter(tag => trip.preferences.interests.includes(tag));
  if (matches.length) facts.push(`Matches your ${matches.join(" and ")} interests.`);
  if (activity.moodTags.includes(trip.mood)) facts.push(`Its ${trip.mood.toLowerCase()} feel matches the mood you selected.`);
  facts.push(`${activity.indoor ? "Indoor" : "Outdoor"} and ${activity.energy.toLowerCase()} effort for your current ${trip.reason.replace("-", " ")} plan.`);
  facts.push(`${activity.walk} minutes walking plus ${activity.duration} minutes on site fits the ${trip.challenge.availableTime}-minute window.`);
  facts.push(`${money(activity.cost, trip)} per person is within your remaining ${money(trip.challenge.budget, trip)} budget.`);
  facts.push(trip.nextActivity.name === "No later activity that day" ? "No later activity is scheduled on this day." : `About ${activity.nextTravel} minutes onward leaves time for ${trip.nextActivity.name} at ${trip.nextActivity.time}.`);
  return facts;
}
function renderDetails() {
  const trip = activeTrip();
  const activity = findActivity(detailId, trip);
  const item = activity || trip.itinerary.find(entry => entry.id === detailId);
  if (!item) return renderHome();
  if (!activity) return `<button class="back-link" data-action="back-detail">${icon("arrow")}Back</button><p class="eyebrow">${escapeHTML(trip.destination)} · ${escapeHTML(item.time)}</p><h1>${escapeHTML(item.name)}</h1><p class="page-lead">${escapeHTML(item.detail || "A planned stop in your itinerary.")}</p>${item.disrupted ? `<button class="button button-primary button-full" data-action="find-plan">Find my Plan B ${icon("next")}</button>` : ""}`;
  const target = recommendationTarget(trip);
  const manualTarget = trip.isManual && target?.userCreated;
  const start = manualTarget ? itemStartMinutes(target) + activity.walk : DEMO_NOW + activity.walk;
  const end = start + activity.duration;
  const leaveTime = manualTarget ? displayClock(itemStartMinutes(target)) : "10:45 am";
  const walkLabel = manualTarget ? "Sample walking estimate" : "Walking time";
  const saved = trip.saved.includes(activity.id);
  return `<button class="back-link" data-action="back-detail">${icon("arrow")}Back</button><p class="eyebrow">${escapeHTML(trip.destination)} · Illustrative sample activity</p>${imgMarkup(activity.image, activity.imageAlt, "detail-photo")}<p class="activity-category">${escapeHTML(activity.category)} · ${activity.indoor ? "Indoors" : "Outdoors"}</p><h1>${escapeHTML(activity.name)}</h1><p class="page-lead">${escapeHTML(activity.description)}</p><div class="detail-metrics"><div><span>Cost per person</span><strong>${money(activity.cost, trip)}</strong></div><div><span>Activity duration</span><strong>${activity.duration} min</strong></div><div><span>${walkLabel}</span><strong>About ${activity.walk} min</strong></div><div><span>Setting</span><strong>${activity.indoor ? "Indoors" : "Outdoors"}</strong></div></div><section class="detail-section"><h2>Why this fits</h2><ul class="fit-points">${factsFor(activity, trip).map(text => `<li>${escapeHTML(text)}</li>`).join("")}</ul></section><section class="detail-section"><h2>Suggested timing</h2><div class="schedule-box"><div class="schedule-row"><span>Leave current location</span><strong>${leaveTime}</strong></div><div class="schedule-row"><span>Arrive and start</span><strong>${displayClock(start)}</strong></div><div class="schedule-row"><span>Finish activity</span><strong>${displayClock(end)}</strong></div><div class="schedule-row"><span>Travel to ${escapeHTML(trip.nextActivity.name)}</span><strong>About ${activity.nextTravel} min · sample estimate</strong></div><div class="schedule-row"><span>Next planned activity</span><strong>${escapeHTML(trip.nextActivity.time)}</strong></div></div></section><p class="estimate-note">Sample estimates only. Venue details and availability are not verified. Travel estimates are illustrative and cannot verify routes from an arbitrary address. The photo is illustrative, not a verified image of this venue.</p><div class="sticky-actions"><button class="button button-primary button-full" data-action="use-alternative" data-id="${escapeHTML(activity.id)}">Use this Plan B</button><button class="button button-quiet button-full" data-action="toggle-saved" data-id="${escapeHTML(activity.id)}">${saved ? "Saved for later · Remove" : "Save for later"}</button></div>`;
}
function displayClock(total) { const hour = Math.floor(total / 60) % 24; const minute = total % 60; return `${hour % 12 || 12}:${String(minute).padStart(2, "0")} ${hour < 12 ? "am" : "pm"}`; }
function clockValue(total) { const value = Math.max(0, Math.min(1439, total)); return `${String(Math.floor(value / 60)).padStart(2, "0")}:${String(value % 60).padStart(2, "0")}`; }
function renderSaved() {
  const trip = activeTrip();
  if (!trip) return `<p class="eyebrow">Your shortlist</p><h1>Saved for later</h1><div class="empty-state"><h2>No trips yet</h2><p>Create a trip before saving backup activities.</p><button class="button button-primary" data-action="new-trip">Add your first trip</button></div>`;
  const activities = trip.saved.map(id => findActivity(id, trip)).filter(Boolean);
  return `<p class="eyebrow">${escapeHTML(trip.destination)} · ${escapeHTML(trip.dates)}</p><h1>Saved for later</h1><p class="page-lead">Your backup plans for this trip.</p>${activities.length ? `<div class="activity-grid">${activities.map((activity, index) => renderActivityCard(activity, index, "saved")).join("")}</div>` : `<div class="empty-state"><span class="empty-icon">${icon("heart")}</span><h2>No saved options yet</h2><p>Your backup plans will appear here.</p><button class="button button-secondary" data-action="go-home">Explore today’s plan</button></div>`}`;
}
function renderProfile() {
  const trip = activeTrip();
  const displayName = session?.displayName?.trim().split(/\s+/)[0] || "";
  if (!trip) return `<p class="eyebrow">Your account</p><h1>Profile</h1><div class="profile-summary"><span class="profile-avatar">${icon("person")}</span><div><strong>${escapeHTML(displayName || "Traveler")}</strong><span>${session?.type === "account" ? "Personal profile" : "Guest session"}</span></div></div><section class="profile-section appearance-row"><span class="appearance-icon">${icon(theme === "dark" ? "moon" : "sun")}</span><div><strong>Dark mode</strong><small>Use a darker app appearance</small></div><label class="switch"><input id="theme-toggle" type="checkbox" aria-label="Dark mode" ${theme === "dark" ? "checked" : ""}><span class="switch-track"></span></label></section><button class="button button-primary button-full" data-action="new-trip">Add your first trip</button><button class="button button-secondary button-full" data-action="reset-demo">Reset demo</button>${session?.type === "account" ? `<button class="button button-quiet button-full" data-action="logout">Log out</button>` : ""}`;
  return `<p class="eyebrow">Your account</p><h1>Profile</h1><div class="profile-summary"><span class="profile-avatar">${icon("person")}</span><div><strong>${displayName ? escapeHTML(displayName) : session?.type === "account" ? "Demo account" : "Guest traveler"}</strong><span>${session?.type === "account" ? "Demo account" : session ? "Guest session" : "Not signed in"}</span></div></div>${!session ? `<div class="profile-auth"><p>Sign in to personalize your demo session.</p><button class="button button-primary button-full" data-action="open-login">Log in</button><button class="button button-secondary button-full" data-action="open-create">Create account</button></div>` : `<section class="profile-section"><div class="section-heading"><h2>Travel preferences</h2><span>${escapeHTML(trip.destination)}</span></div><form id="profile-preferences"><fieldset class="field-set"><legend>Interests</legend><div class="choice-row">${selectedChips(INTERESTS, trip.preferences.interests, "interests")}</div><p class="form-error" data-error="interests" role="alert"></p></fieldset><div class="form-grid"><label class="field"><span>Budget · per person</span><input name="budget" type="number" min="0" max="200" value="${trip.remainingBudget}"></label><label class="field"><span>Available time</span><select name="availableTime">${selectOptions(TIMES, trip.preferences.availableTime, " min")}</select></label><label class="field"><span>Energy level</span><select name="energy">${selectOptions(ENERGY, trip.preferences.energy)}</select></label><label class="field"><span>Walking limit</span><select name="walkingLimit">${selectOptions(WALKS, trip.preferences.walkingLimit, " min")}</select></label></div><button class="button button-secondary button-full" type="submit">Save preferences</button></form></section><section class="profile-section appearance-row"><span class="appearance-icon">${icon(theme === "dark" ? "moon" : "sun")}</span><div><strong>Dark mode</strong><small>Use a darker app appearance</small></div><label class="switch"><input id="theme-toggle" type="checkbox" aria-label="Dark mode" ${theme === "dark" ? "checked" : ""}><span class="switch-track"></span></label></section><p class="profile-note">Demo trip data is stored in this browser and is not securely separated into real user accounts.</p><button class="button button-secondary button-full" data-action="reset-demo">Reset demo</button>${session?.type === "account" ? `<button class="button button-quiet button-full" data-action="logout">${icon("logout")}Log out</button>` : `<button class="button button-quiet button-full" data-action="open-login">Log in to a demo account</button>`}`}`;
}
function renderUnauthProfileExtras() {
  const trip = activeTrip();
  return `<section class="profile-section"><div class="section-heading"><h2>Travel preferences</h2><span>${escapeHTML(trip.destination)}</span></div><form id="profile-preferences"><fieldset class="field-set"><legend>Interests</legend><div class="choice-row">${selectedChips(INTERESTS, trip.preferences.interests, "interests")}</div><p class="form-error" data-error="interests" role="alert"></p></fieldset><div class="form-grid"><label class="field"><span>Budget · per person</span><input name="budget" type="number" min="0" max="200" value="${trip.remainingBudget}"></label><label class="field"><span>Available time</span><select name="availableTime">${selectOptions(TIMES, trip.preferences.availableTime, " min")}</select></label><label class="field"><span>Energy level</span><select name="energy">${selectOptions(ENERGY, trip.preferences.energy)}</select></label><label class="field"><span>Walking limit</span><select name="walkingLimit">${selectOptions(WALKS, trip.preferences.walkingLimit, " min")}</select></label></div><button class="button button-secondary button-full" type="submit">Save preferences</button></form></section><section class="profile-section appearance-row"><span class="appearance-icon">${icon(theme === "dark" ? "moon" : "sun")}</span><div><strong>Dark mode</strong><small>Use a darker app appearance</small></div><label class="switch"><input id="theme-toggle" type="checkbox" aria-label="Dark mode" ${theme === "dark" ? "checked" : ""}><span class="switch-track"></span></label></section><p class="profile-note">Demo trip data is stored in this browser and is not securely separated into real user accounts.</p><button class="button button-secondary button-full" data-action="reset-demo">Reset demo</button>`;
}
function renderAuth(kind) {
  const create = kind === "create-account";
  return `<button class="back-link" data-action="auth-back">${icon("arrow")}Back</button><p class="eyebrow">${create ? "Join PlanB Trip" : "Welcome back"}</p><h1>${create ? "Create account" : "Log in"}</h1><p class="page-lead">Demo only. Use sample details. Credentials are not verified.</p><form id="auth-form" data-kind="${kind}" novalidate>${create ? `<label class="field"><span>Name</span><input name="name" autocomplete="name" required></label>` : ""}<label class="field"><span>Email address</span><input name="email" type="email" autocomplete="email" required></label><label class="field"><span>Password</span><span class="password-wrap"><input name="password" type="password" autocomplete="${create ? "new-password" : "current-password"}" required><button type="button" class="password-toggle" data-action="toggle-password" aria-label="Show password">${icon("eye")}</button></span></label><p class="form-error" data-error="auth" role="alert"></p><button class="button button-primary button-full" type="submit">${create ? "Create account" : "Log in"}</button></form><p class="auth-switch">${create ? `Already have an account? <button data-action="open-login">Log in</button>` : `New here? <button data-action="open-create">Create account</button>`}</p>`;
}
function renderNav() {
  const current = activeSection();
  navRoot.hidden = false;
  navRoot.innerHTML = [["home", "Home", "home"], ["saved", "Saved", "bookmark"], ["profile", "Profile", "person"]].map(([section, label, iconName]) => `<button class="nav-item" data-action="nav" data-section="${section}" aria-current="${current === section ? "page" : "false"}"><span class="nav-pill">${icon(iconName)}<span>${label}</span></span></button>`).join("");
}
function renderTripsModal() {
  const trip = activeTrip();
  return `<div class="sheet-backdrop"><section class="sheet" role="dialog" aria-modal="true" aria-labelledby="dialog-title"><div class="sheet-handle"></div><div class="sheet-header"><h2 id="dialog-title">Your trips</h2><button class="icon-button" data-action="close-modal" data-dialog-focus aria-label="Close trip selector">${icon("close")}</button></div><div class="trip-list">${state.trips.map(item => `<button class="trip-option ${item.id === trip?.id ? "selected" : ""}" data-action="select-trip" data-id="${escapeHTML(item.id)}"><span class="trip-option-pin">${icon("pin")}</span><span class="trip-option-copy"><strong>${escapeHTML(item.name || item.destination)}</strong><small>${escapeHTML(item.dates)} · ${escapeHTML(item.region || item.destination)}</small></span>${item.id === trip?.id ? `<span class="trip-check">${icon("check")}Selected</span>` : ""}</button>`).join("")}${state.trips.length ? "" : '<p class="empty-state">No trips yet. Add your first trip to get started.</p>'}</div><button class="button button-secondary button-full add-trip-button" data-action="new-trip">${icon("plus")}Add trip</button></section></div>`;
}
function renderAddTripModal() {
  return `<div class="sheet-backdrop"><section class="sheet" role="dialog" aria-modal="true" aria-labelledby="dialog-title"><div class="sheet-handle"></div><div class="sheet-header"><h2 id="dialog-title">Add a trip</h2><button class="icon-button" data-action="close-modal" data-dialog-focus aria-label="Close add trip">${icon("close")}</button></div><form id="add-trip-form"><label class="field"><span>Destination</span><select name="destination" required>${TRIP_TEMPLATES.map(template => `<option value="${template.destination}">${template.destination}, ${template.region}</option>`).join("")}</select></label><div class="form-grid"><label class="field"><span>Start date</span><input type="date" name="startDate" value="2026-11-12" required></label><label class="field"><span>End date</span><input type="date" name="endDate" value="2026-11-15" required></label></div><p class="form-error" data-error="dates" role="alert"></p><button class="button button-primary button-full" type="submit">Create trip</button></form></section></div>`;
}
function renderUnsavedActivityModal() {
  return `<div class="sheet-backdrop"><section class="sheet" role="dialog" aria-modal="true" aria-labelledby="dialog-title"><div class="sheet-handle"></div><div class="sheet-header"><h2 id="dialog-title">Unsaved activity</h2><button class="icon-button" data-action="unsaved-continue" data-dialog-focus aria-label="Continue editing">${icon("close")}</button></div><p class="page-lead">Save this activity if it’s valid, discard your changes, or continue editing.</p><div class="button-stack"><button class="button button-primary button-full" data-action="unsaved-save">Save activity</button><button class="button button-secondary button-full" data-action="unsaved-discard">Discard changes</button><button class="button button-quiet button-full" data-action="unsaved-continue">Continue editing</button></div></section></div>`;
}
function renderModal() {
  overlayRoot.innerHTML = modal === "trips" ? renderTripsModal() : modal === "add-trip" ? renderAddTripModal() : modal === "unsaved-activity" ? renderUnsavedActivityModal() : "";
  if (modal === "trips" && profileId !== "demo") overlayRoot.querySelector('[data-action="open-add-trip"]')?.setAttribute("data-action", "new-trip");
}
function render() {
  document.getElementById("screen").innerHTML = renderHeader() + `<main id="view" class="screen" tabindex="-1">${renderScreen()}</main>`;
  if (screen === "profile" && session?.type === "guest") {
    const loginButton = [...document.querySelectorAll('#view [data-action="open-login"]')].find(button => button.textContent.includes("demo account"));
    if (loginButton) {
      const createButton = document.createElement("button");
      createButton.className = "button button-quiet button-full";
      createButton.dataset.action = "open-create";
      createButton.textContent = "Create account";
      loginButton.after(createButton);
    }
  }
  if (screen === "profile" && !session) document.querySelector(".profile-auth")?.insertAdjacentHTML("afterend", renderUnauthProfileExtras());
  renderNav();
  renderModal();
  if (screen === "details" && activeTrip()?.isManual && activeTrip().nextActivity.name === "No later activity that day") {
    const scheduleRows = document.querySelectorAll("#view .schedule-row");
    if (scheduleRows[3]) scheduleRows[3].querySelector("span").textContent = "Sample onward travel estimate";
    if (scheduleRows[4]) scheduleRows[4].querySelector("strong").textContent = "No later activity this day";
  }
  window.scrollTo(0, 0);
  const heading = document.querySelector("#view h1");
  heading?.setAttribute("tabindex", "-1");
  heading?.focus({ preventScroll: true });
}
function renderScreen() {
  if (screen === "welcome") return renderWelcome();
  if (screen === "first-trip") return renderFirstTrip();
  if (screen === "trip-details") return renderTripDetails();
  if (screen === "itinerary-builder") return renderBuilder();
  if (screen === "add-activity") return renderAddActivity();
  if (screen === "review-trip") return renderReview();
  if (screen === "trip-dashboard") return renderTripDashboard();
  if (screen === "plan-target") return renderPlanBContext();
  if (screen === "setup") return renderSetup();
  if (screen === "home") return renderHome();
  if (screen === "today") return renderToday();
  if (screen === "change") return renderChange();
  if (screen === "recommendations") return renderRecommendations();
  if (screen === "details") return renderDetails();
  if (screen === "saved") return renderSaved();
  if (screen === "profile") return renderProfile();
  if (screen === "login" || screen === "create-account") return renderAuth(screen);
  return renderWelcome();
}
function enterDemo() {
  setSession({ type: "guest", displayName: "" });
  screen = "home";
  render();
}
function createTrip(form) {
  const data = new FormData(form);
  const destination = String(data.get("destination"));
  const startDate = String(data.get("startDate"));
  const endDate = String(data.get("endDate"));
  const error = overlayRoot.querySelector('[data-error="dates"]');
  if (!startDate || !endDate || endDate < startDate) { error.textContent = "Choose an end date on or after the start date."; return; }
  const template = TRIP_TEMPLATES.find(item => item.destination === destination);
  if (!template) { error.textContent = "Choose one of the sample destinations."; return; }
  const trip = clone(template);
  trip.id = `${destination.toLowerCase()}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
  trip.startDate = startDate;
  trip.endDate = endDate;
  trip.dates = fullDateRange(startDate, endDate);
  trip.saved = [];
  trip.remainingBudget = trip.budget;
  trip.challenge = { availableTime: trip.preferences.availableTime, budget: trip.budget, energy: trip.preferences.energy };
  trip.sort = "recommended";
  trip.undo = null;
  state.trips.push(trip);
  state.activeTripId = trip.id;
  persist();
  closeModal(false);
  screen = "home";
  setSession(session || { type: "guest", displayName: "" });
  render();
}
function toggleSaved(id) {
  const trip = activeTrip();
  trip.saved = trip.saved.includes(id) ? trip.saved.filter(item => item !== id) : [...trip.saved, id];
  persist();
  render();
  announce(trip.saved.includes(id) ? "Activity saved." : "Activity removed from Saved.");
}
function replaceActivity(id) {
  const trip = activeTrip();
  const activity = findActivity(id, trip);
  const target = recommendationTarget(trip);
  const manualDay = trip.isManual ? trip.days.find(day => day.date === target?.date) : null;
  const manualSlot = manualDay?.activities.findIndex(item => item.id === target?.id || item.replacementFor === trip.recommendationTargetId && item.planB) ?? -1;
  const slot = trip.itinerary.findIndex(item => item.id === target?.id || item.replacementFor === trip.recommendationTargetId && item.planB);
  if (!activity || (trip.isManual ? manualSlot < 0 : slot < 0) || trip.itinerary.some(item => item.id === id && item.id !== target?.id)) return;
  const old = trip.isManual ? manualDay.activities[manualSlot] : trip.itinerary[slot];
  if (trip.isManual && target?.fixedBooking && !window.confirm("This changes the selected fixed booking in your itinerary only. It will not cancel a real booking or issue a refund. Continue?")) return;
  const undo = { itinerary: clone(trip.itinerary), days: trip.isManual ? clone(trip.days) : null, remainingBudget: trip.remainingBudget, challenge: clone(trip.challenge), preferences: clone(trip.preferences), recommendationTargetId: trip.recommendationTargetId };
  const oldCost = old.planB && old.cost != null || old.budgetCharged && old.cost != null ? Number(old.cost) : 0;
  const nextBudget = Number(trip.remainingBudget) + oldCost - activity.cost;
  if (nextBudget < 0) return;
  const start = trip.isManual ? itemStartMinutes(target) + activity.walk : DEMO_NOW + activity.walk;
  const originalActivity = old.originalActivity || { ...clone(target || old), tags: targetTags(target || old, trip) };
  const replacement = { id: activity.id, name: activity.name, category: activity.category, time: displayClock(start), endTime: displayClock(start + activity.duration), startTime: trip.isManual ? clockValue(start) : undefined, duration: activity.duration, location: activity.location, status: "Upcoming", detail: activity.description, disrupted: true, planB: true, cost: activity.cost, budgetCharged: true, fixedBooking: false, replacementFor: originalActivity.id, originalActivity };
  if (trip.isManual) {
    manualDay.activities.splice(manualSlot, 1, replacement);
    syncManualItinerary(trip);
  } else trip.itinerary.splice(slot, 1, replacement);
  trip.recommendationTargetId = originalActivity.id;
  trip.undo = undo;
  trip.remainingBudget = nextBudget;
  trip.challenge.budget = nextBudget;
  trip.preferences.budget = nextBudget;
  screen = trip.isManual ? "trip-dashboard" : "today";
  persist();
  render();
  announce("Your day is back on track.");
}
function undoReplacement() {
  const trip = activeTrip();
  if (!trip.undo) return;
  trip.itinerary = clone(trip.undo.itinerary);
  if (trip.undo.days) trip.days = clone(trip.undo.days);
  trip.remainingBudget = trip.undo.remainingBudget;
  trip.challenge = clone(trip.undo.challenge);
  trip.preferences = clone(trip.undo.preferences);
  trip.recommendationTargetId = trip.undo.recommendationTargetId;
  trip.undo = null;
  persist();
  render();
  announce("Your previous itinerary and budget are restored.");
}
function resetDemo() {
  const message = profileId === "demo" ? "Reset all sample trips, saved activities, and itinerary changes? Your demo sign-in and theme will remain." : "Reset this personal profile’s trips and saved activities? Your demo sign-in and theme will remain.";
  if (!window.confirm(message)) return;
  const displayName = state.displayName || session?.displayName || "";
  state = profileId === "demo" ? freshState() : freshUserState();
  if (profileId !== "demo") state.displayName = displayName;
  persist();
  screen = session ? "home" : "welcome";
  modal = null;
  detailId = null;
  render();
}
async function accountLookupKey(email) {
  const normalized = email.trim().toLowerCase();
  try {
    if (window.crypto?.subtle) {
      const digest = await window.crypto.subtle.digest("SHA-256", new TextEncoder().encode(normalized));
      return [...new Uint8Array(digest)].map(byte => byte.toString(16).padStart(2, "0")).join("");
    }
  } catch (_) { /* Use the local fallback in browsers without Web Crypto support. */ }
  let hash = 2166136261;
  for (const character of normalized) hash = Math.imul(hash ^ character.codePointAt(0), 16777619);
  return `local-${(hash >>> 0).toString(36)}`;
}
async function handleAuth(form) {
  const data = new FormData(form);
  const kind = form.dataset.kind;
  const email = String(data.get("email") || "").trim();
  const password = String(data.get("password") || "");
  const name = String(data.get("name") || "").trim();
  const error = form.querySelector('[data-error="auth"]');
  const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  let message = "";
  if (kind === "create-account" && !name) message = "Enter your name to continue.";
  else if (!validEmail) message = "Enter a valid email address.";
  else if (kind === "create-account" && password.length < 8) message = "Use a password with at least 8 characters.";
  else if (!password) message = "Enter a sample password.";
  form.querySelectorAll('input[type="password"], input[data-password-visible="true"]').forEach(input => { input.value = ""; input.type = "password"; input.dataset.passwordVisible = "false"; });
  if (message) { error.textContent = message; return; }
  error.textContent = "";
  const accountKey = await accountLookupKey(email);
  if (kind === "create-account") {
    let newProfileId = accountIndex[accountKey];
    if (!newProfileId || !profiles[newProfileId]) {
      newProfileId = makeId("profile");
      profiles[newProfileId] = freshUserState();
      profiles[newProfileId].displayName = name;
      accountIndex[accountKey] = newProfileId;
    }
    setSession({ type: "account", profileId: newProfileId, displayName: profiles[newProfileId].displayName || name });
    screen = state.trips.length ? "home" : "first-trip";
    noticeText = "Welcome aboard!";
  } else {
    const returningProfileId = accountIndex[accountKey];
    if (returningProfileId && profiles[returningProfileId]) {
      setSession({ type: "account", profileId: returningProfileId, displayName: profiles[returningProfileId].displayName || "Traveler" });
      screen = state.trips.length ? "home" : "first-trip";
      noticeText = "Welcome back.";
    } else {
      setSession({ type: "demo", profileId: "demo", displayName: "Demo traveler" });
      screen = "home";
      noticeText = "You’re logged in to the demo.";
    }
  }
  persist();
  render();
}
function templateForDestination(destination) { return TRIP_TEMPLATES.find(template => template.destination === destination); }
function createManualTrip(form) {
  const data = new FormData(form);
  const name = String(data.get("name") || "").trim();
  const destination = String(data.get("destination") || "");
  const startDate = String(data.get("startDate") || "");
  const endDate = String(data.get("endDate") || "");
  const travelers = Number(data.get("travelers"));
  const error = form.querySelector('[data-error="trip-details"]');
  if (!name || !destination || !startDate || !endDate) { error.textContent = "Complete all required trip details."; return false; }
  if (endDate < startDate) { error.textContent = "End date must be on or after the start date."; return false; }
  if (!Number.isInteger(travelers) || travelers < 1) { error.textContent = "Enter a positive whole number of travelers."; return false; }
  const template = templateForDestination(destination);
  if (!template) { error.textContent = "Choose one of the supported sample destinations."; return false; }
  const existing = editingTripId ? state.trips.find(trip => trip.id === editingTripId) : null;
  const dates = datesBetween(startDate, endDate);
  const oldDays = existing ? tripDays(existing) : [];
  const removedDays = oldDays.filter(day => !dates.includes(day.date) && day.activities.length);
  if (removedDays.length && !window.confirm("Changing these dates removes activities on days outside the new trip range. Continue?")) return false;
  const trip = existing || {
    id: makeId("trip"), isManual: true, saved: [], preferences: clone(template.preferences), alternatives: clone(template.alternatives),
    remainingBudget: template.budget, challenge: { availableTime: 120, budget: template.budget, energy: "Medium" },
    mood: "Curious", reason: "weather", sort: "recommended", planningStatus: "in-progress", itinerary: []
  };
  Object.assign(trip, { name, destination, region: template.region, currency: template.currency, symbol: template.symbol, startDate, endDate, dates: fullDateRange(startDate, endDate), travelers, coverImage: template.coverImage, coverAlt: template.coverAlt, currentLocation: destination, nextActivity: template.nextActivity, weather: "Sample forecast not selected", temperature: "Sample", alternatives: clone(template.alternatives), isManual: true, planningStatus: "in-progress", isSaved: false });
  trip.days = dates.map(date => oldDays.find(day => day.date === date) || { date, activities: [] });
  if (!existing) state.trips.push(trip);
  state.activeTripId = trip.id;
  editingTripId = null;
  selectedDayDate = dates[0];
  syncManualItinerary(trip);
  persist();
  screen = "itinerary-builder";
  render();
  return true;
}
function syncManualItinerary(trip = activeTrip()) {
  if (!trip?.isManual) return;
  trip.itinerary = tripDays(trip).flatMap(day => day.activities.map(activity => ({
    ...activity, date: day.date, time: activity.startTime, status: "Upcoming", detail: activity.notes || "User-added activity."
  })));
}
function saveManualActivity(form, renderAfterSave = true) {
  const trip = activeTrip();
  const day = getSelectedDay(trip);
  const data = new FormData(form);
  const name = String(data.get("name") || "").trim();
  const location = String(data.get("location") || "").trim();
  const startTime = String(data.get("startTime") || "");
  const duration = Number(data.get("duration"));
  const costInput = String(data.get("cost") || "").trim();
  const cost = costInput === "" ? null : Number(costInput);
  const error = form.querySelector('[data-error="activity"]');
  if (!name || !location || !/^([01]\d|2[0-3]):[0-5]\d$/.test(startTime)) { error.textContent = "Add an activity name, location, and valid start time."; return false; }
  if (!Number.isInteger(duration) || duration <= 0) { error.textContent = "Duration must be a positive whole number of minutes."; return false; }
  const [hours, minutes] = startTime.split(":").map(Number);
  if (hours * 60 + minutes + duration > 1440) { error.textContent = "Activities must end by midnight. Choose an earlier start or shorter duration."; return false; }
  if (cost !== null && (!Number.isFinite(cost) || cost < 0)) { error.textContent = "Estimated cost must be zero or more, or left blank if unknown."; return false; }
  const current = editingActivityId ? day.activities.find(item => item.id === editingActivityId) : null;
  const start = hours * 60 + minutes;
  const overlap = day.activities.some(item => item.id !== current?.id && start < activityEndMinutes(item) && start + duration > itemStartMinutes(item));
  if (overlap && !window.confirm("This activity overlaps another plan. Save the overlap anyway?")) return false;
  const category = current?.category || inferCategory(`${name} ${String(data.get("notes") || "")}`);
  const activity = { id: current?.id || makeId("activity"), name, location, startTime, duration, cost, notes: String(data.get("notes") || "").trim(), fixedBooking: data.get("fixedBooking") === "on", category, tags: category ? [category] : [], moodTags: [], userCreated: true };
  if (current) day.activities.splice(day.activities.findIndex(item => item.id === current.id), 1, activity);
  else day.activities.push(activity);
  day.activities.sort((a, b) => a.startTime.localeCompare(b.startTime));
  trip.planningStatus = "in-progress";
  selectedDayDate = day.date;
  syncManualItinerary(trip);
  editingActivityId = null;
  activityInitialSnapshot = null;
  persist();
  if (renderAfterSave) { screen = "itinerary-builder"; render(); }
  return true;
}
function activityFormSnapshot(form) {
  const data = new FormData(form);
  return JSON.stringify({ name: String(data.get("name") || "").trim(), location: String(data.get("location") || "").trim(), startTime: String(data.get("startTime") || ""), duration: String(data.get("duration") || ""), cost: String(data.get("cost") || "").trim(), notes: String(data.get("notes") || "").trim(), fixedBooking: data.get("fixedBooking") === "on" });
}
function activityFormIsDirty() {
  const form = document.getElementById("activity-form");
  return !!form && activityFormSnapshot(form) !== activityInitialSnapshot;
}
function finishPendingUnsavedAction() {
  const pending = pendingUnsavedAction;
  pendingUnsavedAction = null;
  editingActivityId = null;
  activityInitialSnapshot = null;
  if (!pending || ["back-flow", "cancel-activity"].includes(pending.action)) screen = "itinerary-builder";
  else if (pending.action === "home" || pending.action === "nav" && pending.section === "home") screen = "home";
  else if (pending.action === "nav") screen = pending.section;
  else if (pending.action === "logout") { setSession(null); screen = "welcome"; }
  else if (pending.action === "open-trips") { screen = "itinerary-builder"; render(); openModal("trips", document.querySelector(".trip-switcher")); return; }
  else screen = "itinerary-builder";
  render();
}
function itemStartMinutes(activity) {
  const [hours, minutes] = String(activity.startTime || "00:00").split(":").map(Number);
  return hours * 60 + minutes;
}
function manualTripCard(trip) {
  return `<article class="my-trip-card">${imgMarkup(trip.coverImage, trip.coverAlt, "my-trip-photo")}<div class="my-trip-copy"><p class="activity-category">${escapeHTML(trip.destination)} · ${escapeHTML(trip.dates)}</p><h2>${escapeHTML(trip.name || trip.destination)}</h2><p>${tripDays(trip).reduce((sum, day) => sum + day.activities.length, 0)} activities · ${trip.planningStatus === "in-progress" ? "In progress" : "Saved"}</p><div class="activity-actions"><button class="button button-secondary" data-action="open-trip" data-id="${escapeHTML(trip.id)}">${trip.planningStatus === "in-progress" ? "Continue planning" : "Open trip"}</button></div></div></article>`;
}
function renderManualHome() {
  const today = localTodayISO();
  const todayTrips = state.trips.filter(trip => trip.startDate <= today && trip.endDate >= today);
  const selected = todayTrips.find(trip => trip.id === homeTodayTripId) || todayTrips[0];
  const day = selected?.days.find(item => item.date === today);
  const hasActivities = day?.activities?.length;
  const tripsHTML = state.trips.length ? `<div class="my-trip-list">${state.trips.map(manualTripCard).join("")}</div>` : `<div class="empty-state"><h2>No trips yet</h2><p>Your first trip starts with a destination. Add activities whenever you’re ready.</p><button class="button button-primary" data-action="new-trip">Add your first trip</button></div>`;
  const todayHTML = selected ? `<div class="section-heading"><h2>${escapeHTML(selected.destination)} · ${escapeHTML(dateHeading(today))}</h2>${todayTrips.length > 1 ? `<label class="today-trip-select"><span class="sr-only">Choose today’s trip</span><select data-action="today-trip">${todayTrips.map(trip => `<option value="${escapeHTML(trip.id)}" ${trip.id === selected.id ? "selected" : ""}>${escapeHTML(trip.name)}</option>`).join("")}</select></label>` : ""}</div>${hasActivities ? `<div class="manual-activity-list">${sortedDayActivities(day).map(renderManualActivity).join("")}</div>` : `<p class="open-day">No activities planned for this date.</p>`}` : `<div class="empty-state compact-empty"><h2>No trip scheduled for today.</h2><p>Your saved trips will stay here until their dates arrive.</p></div>`;
  const activityChoices = state.trips.some(trip => tripDays(trip).some(item => item.activities.length));
  const planBHTML = activityChoices ? `<p>Something changed? Let’s find a Plan B.</p><button class="button button-secondary button-full" data-action="choose-plan-target">Choose an activity</button>` : state.trips.length ? `<p>Add an activity to find alternatives if your plans change.</p><button class="button button-secondary button-full" data-action="quick-add-activity">Add activity</button>` : `<p>Add a trip and an activity to find alternatives if your plans change.</p><button class="button button-secondary button-full" data-action="new-trip">Add your first trip</button>`;
  return `${noticeText ? `<div class="success-note" role="status">${escapeHTML(noticeText)}</div>` : ""}<p class="eyebrow">${session?.displayName ? `Welcome, ${escapeHTML(session.displayName.split(/\s+/)[0])}` : "Your personal trips"}</p><h1>My trips</h1>${tripsHTML}<button class="button button-secondary button-full add-trip-home" data-action="new-trip">${icon("plus")}${state.trips.length ? "Add trip" : "Add your first trip"}</button><section class="home-today"><div class="section-heading"><h2>Today’s plan</h2></div>${todayHTML}</section><section class="home-plan-b"><h2>Find my Plan B</h2>${planBHTML}</section>`;
}
function updateTripTarget(trip, day, activity) {
  const template = templateForDestination(trip.destination);
  trip.nextActivity = { name: "No later activity that day", time: "No later activity", minutesFromNow: 1440 };
  if (trip.isManual) {
    const targetTime = activity.startTime;
    const next = sortedDayActivities(day).find(item => item.id !== activity.id && item.startTime > targetTime);
    if (next) {
      const [startHour, startMinute] = targetTime.split(":").map(Number);
      const [nextHour, nextMinute] = next.startTime.split(":").map(Number);
      trip.nextActivity = { name: next.name, time: next.startTime, minutesFromNow: nextHour * 60 + nextMinute - startHour * 60 - startMinute };
    }
    trip.manualDayDate = day.date;
  } else if (template) trip.nextActivity = clone(template.nextActivity);
  trip.recommendationTargetId = activity.id;
  trip.recommendationTargetSnapshot = clone(activity);
}
function setInterest(value) {
  const trip = activeTrip();
  const old = trip.preferences.interests;
  trip.preferences.interests = old.includes(value) ? old.filter(item => item !== value) : [...old, value];
  persist();
  const selected = trip.preferences.interests.includes(value);
  document.querySelectorAll(`[data-group="interests"][data-value="${CSS.escape(value)}"]`).forEach(button => button.setAttribute("aria-pressed", String(selected)));
  if (!trip.preferences.interests.length) document.querySelector('[data-error="interests"]')?.replaceChildren(document.createTextNode("Choose at least one interest."));
  else document.querySelector('[data-error="interests"]')?.replaceChildren();
}
function savePreferences(form) {
  const trip = activeTrip();
  const data = new FormData(form);
  if (!trip.preferences.interests.length) { form.querySelector('[data-error="interests"]').textContent = "Choose at least one interest."; return; }
  const budget = Number(data.get("budget"));
  if (!Number.isFinite(budget) || budget < 0 || budget > 200) { form.querySelector('[name="budget"]').setCustomValidity("Enter a budget from 0 to 200."); form.querySelector('[name="budget"]').reportValidity(); return; }
  form.querySelector('[name="budget"]').setCustomValidity("");
  trip.remainingBudget = budget;
  trip.preferences = { ...trip.preferences, budget, availableTime: Number(data.get("availableTime")), energy: String(data.get("energy")), walkingLimit: Number(data.get("walkingLimit")) };
  trip.challenge = { ...trip.challenge, budget, availableTime: trip.preferences.availableTime, energy: trip.preferences.energy };
  persist();
  announce("Preferences saved.");
  render();
}
function selectPlanTarget(form) {
  const data = new FormData(form);
  const trip = state.trips.find(item => item.id === data.get("tripId"));
  if (!trip) { form.querySelector('[data-error="plan-target"]').textContent = "Choose a trip first."; return; }
  state.activeTripId = trip.id;
  let day;
  let activity;
  if (trip.isManual) {
    day = trip.days.find(item => item.date === data.get("targetDate"));
    activity = day?.activities.find(item => item.id === data.get("activityId"));
  } else activity = trip.itinerary.find(item => item.id === data.get("activityId"));
  if (!activity) { form.querySelector('[data-error="plan-target"]').textContent = "Choose an activity with a saved itinerary entry."; return; }
  if (trip.isManual && day) selectedDayDate = day.date;
  trip.recommendationCategory = activity.category || "";
  updateTripTarget(trip, day, activity);
  trip.challenge = { availableTime: trip.preferences.availableTime, budget: trip.remainingBudget, energy: trip.preferences.energy };
  persist();
  screen = "change";
  render();
}
app.addEventListener("submit", event => {
  const form = event.target;
  if (!(form instanceof HTMLFormElement)) return;
  event.preventDefault();
  if (form.id === "setup-form") {
    const trip = activeTrip();
    const data = new FormData(form);
    if (!trip.preferences.interests.length) { form.querySelector('[data-error="interests"]').textContent = "Choose at least one interest."; return; }
    const budget = Number(data.get("budget"));
    if (!Number.isFinite(budget) || budget < 0 || budget > 200) { form.querySelector('[name="budget"]').setCustomValidity("Enter a budget from 0 to 200."); form.querySelector('[name="budget"]').reportValidity(); return; }
    trip.remainingBudget = budget;
    trip.preferences = { ...trip.preferences, budget, availableTime: Number(data.get("availableTime")), energy: String(data.get("energy")), walkingLimit: Number(data.get("walkingLimit")) };
    trip.challenge = { availableTime: trip.preferences.availableTime, budget, energy: trip.preferences.energy };
    screen = "today";
    noticeText = "";
    persist();
    render();
  } else if (form.id === "profile-preferences") savePreferences(form);
  else if (form.id === "auth-form") handleAuth(form);
  else if (form.id === "trip-details-form") createManualTrip(form);
  else if (form.id === "activity-form") saveManualActivity(form);
  else if (form.id === "plan-target-form") selectPlanTarget(form);
  else if (form.id === "add-trip-form") createTrip(form);
});
app.addEventListener("change", event => {
  if (event.target.id === "sort-results") { activeTrip().sort = event.target.value; persist(); render(); }
  if (event.target.name === "reason") { activeTrip().reason = event.target.value; persist(); }
  if (event.target.id === "theme-toggle") setTheme(event.target.checked ? "dark" : "light");
  if (event.target.id === "today-trip") { homeTodayTripId = event.target.value; render(); }
  if (event.target.name === "tripId" && screen === "plan-target") {
    state.activeTripId = event.target.value;
    selectedDayDate = activeTrip()?.days?.[0]?.date || null;
    persist();
    render();
  }
  if (event.target.name === "targetDate" && screen === "plan-target") { selectedDayDate = event.target.value; render(); }
});
app.addEventListener("click", event => {
  if (modal && event.target.classList.contains("sheet-backdrop")) { closeModal(); return; }
  const button = event.target.closest("[data-action]");
  if (!button) return;
  const { action, id, section, value } = button.dataset;
  if (modal && button.closest(".sheet-backdrop")) {
    if (action === "close-modal") closeModal();
    else if (action === "open-add-trip") openAddTrip(button);
    else if (action === "select-trip") { state.activeTripId = id; persist(); closeModal(); screen = "home"; render(); }
    else if (action === "new-trip") { closeModal(false); editingTripId = null; tripDetailsOrigin = "home"; screen = "trip-details"; render(); }
    else if (action === "unsaved-continue") closeModal();
    else if (action === "unsaved-discard") { closeModal(false); finishPendingUnsavedAction(); }
    else if (action === "unsaved-save") { const form = document.getElementById("activity-form"); if (saveManualActivity(form, false)) { closeModal(false); finishPendingUnsavedAction(); } }
    return;
  }
  if (screen === "add-activity" && ["home", "nav", "back-flow", "cancel-activity", "open-trips", "logout"].includes(action) && activityFormIsDirty()) {
    pendingUnsavedAction = { action, section };
    openModal("unsaved-activity", button);
    return;
  }
  if (action === "new-trip") { editingTripId = null; tripDetailsOrigin = screen === "first-trip" ? "first-trip" : "home"; screen = "trip-details"; render(); }
  else if (action === "back-flow") {
    if (screen === "first-trip") screen = "welcome";
    else if (screen === "trip-details") screen = tripDetailsOrigin;
    else if (screen === "itinerary-builder" || screen === "review-trip") screen = activeTrip()?.isManual ? "trip-dashboard" : "home";
    else if (screen === "add-activity") screen = "itinerary-builder";
    else if (screen === "trip-dashboard" || screen === "plan-target") screen = "home";
    else screen = "home";
    render();
  }
  else if (action === "open-trip") { state.activeTripId = id; screen = "trip-dashboard"; selectedDayDate = state.trips.find(trip => trip.id === id)?.days?.[0]?.date || null; persist(); render(); }
  else if (action === "quick-add-activity") { const trip = activeTrip(); const day = trip.days.find(item => !item.activities.length) || trip.days[0]; selectedDayDate = day?.date || null; editingActivityId = null; screen = "add-activity"; render(); }
  else if (action === "continue-planning") { screen = "itinerary-builder"; selectedDayDate ||= activeTrip()?.days?.[0]?.date || null; render(); }
  else if (action === "continue-day" || action === "select-day") { selectedDayDate = button.dataset.date; screen = "itinerary-builder"; render(); }
  else if (action === "edit-trip-details") { editingTripId = activeTrip()?.id || null; tripDetailsOrigin = screen; screen = "trip-details"; render(); }
  else if (action === "add-activity") { editingActivityId = null; activityInitialSnapshot = null; screen = "add-activity"; render(); }
  else if (action === "edit-activity") { editingActivityId = id; screen = "add-activity"; render(); }
  else if (action === "cancel-activity") { editingActivityId = null; activityInitialSnapshot = null; screen = "itinerary-builder"; render(); }
  else if (action === "delete-activity") {
    const trip = activeTrip();
    const day = getSelectedDay(trip);
    if (window.confirm("Delete this activity from the day?")) { day.activities = day.activities.filter(item => item.id !== id); syncManualItinerary(trip); persist(); render(); }
  }
  else if (action === "review-trip") { screen = "review-trip"; render(); }
  else if (action === "review-day") { selectedDayDate = button.dataset.date; screen = "itinerary-builder"; render(); }
  else if (action === "back-builder") { screen = "itinerary-builder"; render(); }
  else if (action === "finish-later") { const trip = activeTrip(); trip.planningStatus = "in-progress"; persist(); screen = "home"; noticeText = "Trip saved. Continue planning anytime."; render(); }
  else if (action === "save-trip-home") { const trip = activeTrip(); trip.planningStatus = "saved"; trip.isSaved = true; persist(); screen = "home"; noticeText = "Trip saved."; render(); }
  else if (action === "choose-plan-target") { screen = "plan-target"; render(); }
  if (action === "home") { event.preventDefault(); navTo("home"); }
  else if (action === "nav") navTo(section);
  else if (action === "explore-demo") enterDemo();
  else if (action === "open-login") { screen = "login"; render(); }
  else if (action === "open-create") { screen = "create-account"; render(); }
  else if (action === "auth-back") { screen = "welcome"; render(); }
  else if (action === "toggle-password") {
    const input = button.parentElement.querySelector("input");
    const show = input.type === "password";
    input.type = show ? "text" : "password";
    input.dataset.passwordVisible = String(show);
    button.setAttribute("aria-label", show ? "Hide password" : "Show password");
    button.innerHTML = icon(show ? "eyeOff" : "eye");
  }
  else if (action === "open-trips") openModal("trips", button);
  else if (action === "close-modal") closeModal();
  else if (action === "open-add-trip") openAddTrip(button);
  else if (action === "select-trip") { state.activeTripId = id; persist(); closeModal(); screen = "home"; render(); }
  else if (action === "set-mood") { activeTrip().mood = value; persist(); render(); announce(`${value} mood selected.`); }
  else if (action === "view-itinerary") { screen = "today"; render(); }
  else if (action === "update-disruption") {
    const trip = activeTrip();
    trip.recommendationTargetId = disruptedActivity(trip)?.id || null;
    persist();
    screen = "recommendations";
    render();
  }
  else if (action === "change-reason") { screen = "change"; render(); }
  else if (action === "find-plan") {
    const trip = activeTrip();
    const detailItem = screen === "details" ? trip.itinerary.find(item => item.id === detailId) : null;
    trip.recommendationTargetId = (detailItem?.disrupted || detailItem?.planB ? detailItem : disruptedActivity(trip))?.id || null;
    screen = "change";
    render();
  }
  else if (action === "back-home") { screen = "home"; render(); }
  else if (action === "back-detail") { screen = detailParent; render(); }
  else if (action === "activity-details" || action === "details") { detailId = id; detailParent = screen === "saved" ? "saved" : screen === "recommendations" ? "recommendations" : "home"; screen = "details"; render(); }
  else if (action === "toggle-interest") setInterest(value);
  else if (action === "find-alternatives") {
    if (submitLocked) return;
    const trip = activeTrip();
    const target = recommendationTarget(trip);
    const budget = Number(document.getElementById("change-budget").value);
    if (!Number.isFinite(budget) || budget < 0 || budget > 200) { document.getElementById("change-budget").setCustomValidity("Enter a budget from 0 to 200."); document.getElementById("change-budget").reportValidity(); return; }
    document.getElementById("change-budget").setCustomValidity("");
    const categoryField = document.getElementById("target-category");
    if (categoryField && !categoryField.value) { document.getElementById("target-category-error").textContent = "Choose an activity category to personalize suggestions."; categoryField.focus(); return; }
    if (categoryField) trip.recommendationCategory = categoryField.value;
    else if (!target?.userCreated) trip.recommendationCategory = target?.category || "";
    trip.reason = document.querySelector('input[name="reason"]:checked')?.value || trip.reason;
    trip.challenge = { availableTime: Number(document.getElementById("change-time").value), budget, energy: document.getElementById("change-energy").value };
    trip.remainingBudget = budget;
    trip.preferences.budget = budget;
    persist();
    submitLocked = true;
    button.disabled = true;
    screenRoot.querySelector("#view").innerHTML = `<div class="loading-state"><span class="spinner" aria-hidden="true"></span><p>Finding your Plan B…</p></div>`;
    window.setTimeout(() => { submitLocked = false; screen = "recommendations"; render(); }, 500);
  }
  else if (action === "toggle-saved") toggleSaved(id);
  else if (action === "remove-saved") { activeTrip().saved = activeTrip().saved.filter(item => item !== id); persist(); render(); announce("Activity removed from Saved."); }
  else if (action === "use-alternative") replaceActivity(id);
  else if (action === "undo") undoReplacement();
  else if (action === "adjust-preferences" || action === "open-setup") { screen = "setup"; render(); }
  else if (action === "go-home") navTo("home");
  else if (action === "increase-budget") { const trip = activeTrip(); trip.challenge.budget = Math.min(200, Number(trip.challenge.budget) + 10); trip.remainingBudget = trip.challenge.budget; trip.preferences.budget = trip.challenge.budget; persist(); render(); }
  else if (action === "extend-walk") { const trip = activeTrip(); trip.preferences.walkingLimit = Math.min(30, Number(trip.preferences.walkingLimit) + 10); persist(); render(); }
  else if (action === "logout") { setSession(null); screen = "welcome"; render(); }
  else if (action === "reset-demo") resetDemo();
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape" && modal) { closeModal(); return; }
  if (event.key === "Escape" && screen === "add-activity") {
    event.preventDefault();
    if (activityFormIsDirty()) { pendingUnsavedAction = { action: "cancel-activity" }; openModal("unsaved-activity", document.activeElement); }
    else { screen = "itinerary-builder"; render(); }
    return;
  }
  if (event.key === "Escape" && ["login", "create-account"].includes(screen)) { document.querySelectorAll('#auth-form input[type="password"]').forEach(input => { input.value = ""; }); screen = "welcome"; render(); }
  if (event.key === "Tab" && modal) {
    const focusable = [...overlayRoot.querySelectorAll('button:not([disabled]), input:not([disabled]), select:not([disabled]), [href], [tabindex]:not([tabindex="-1"])')];
    if (!focusable.length) return;
    const first = focusable[0]; const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
  }
});

render();
