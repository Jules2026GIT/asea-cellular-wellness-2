/**
 * Cellular Signal Check — quiz content and scoring.
 *
 * Part 1 measures toxic load across six exposure pillars.
 * Part 2 measures the six habits of the Cell S.I.G.N.A.L. Method.
 * Seven "tap all that apply" questions: four for toxic load, three for S.I.G.N.A.L.
 * Each pillar or letter scores the share of its items tapped (0–100%).
 */

export type PartId = "load" | "signal";

export interface Item {
  id: string;
  /** Pillar id (Part 1) or S.I.G.N.A.L. letter (Part 2). */
  category: string;
  label: string;
}

export interface Question {
  id: string;
  part: PartId;
  title: string;
  prompt: string;
  items: Item[];
}

export interface Pillar {
  id: string;
  name: string;
  short: string;
  why: string;
  swaps: string[];
}

export interface SignalStep {
  id: string;
  letter: string;
  name: string;
  tagline: string;
  message: string;
  firstMove: string;
}

export const pillars: Pillar[] = [
  {
    id: "air",
    name: "Air",
    short: "Indoor and outdoor air quality",
    why: "Indoor air is often more polluted than the air outside. Fragrance, combustion and poor ventilation add up, and your lungs hand all of it to your bloodstream.",
    swaps: [
      "Retire the plug-ins, candles and sprays. Open a window for ten minutes a day instead.",
      "Run a HEPA air purifier in the room where you sleep.",
      "Use the range hood every time you cook, especially on a gas stove.",
    ],
  },
  {
    id: "pesticides",
    name: "Pesticides",
    short: "Sprays on food, lawns and pets",
    why: "Residues from conventional produce, lawn treatments and flea-and-tick products are some of the most common daily chemical exposures.",
    swaps: [
      "Buy organic for the most heavily sprayed produce (berries, spinach, kale, grapes, apples).",
      "Wash produce in a baking-soda soak, not just a rinse.",
      "Skip lawn chemicals and ask your vet about lower-toxin pest options.",
    ],
  },
  {
    id: "upf",
    name: "Ultra-Processed Food",
    short: "Packaged, boxed and drive-through food",
    why: "Ultra-processed food is engineered to be eaten fast and often. It brings additives, seed oils and packaging chemicals along, and it crowds out the real food your cells are asking for.",
    swaps: [
      "Build every meal around a protein and a plant you could find in nature.",
      "Shop the edges of the store first. Read any label with more than five ingredients.",
      "Swap one soda or sweetened coffee a day for sparkling water with citrus.",
    ],
  },
  {
    id: "hormone",
    name: "Hormone Disruptors",
    short: "Fragrance, plastics, receipts and nonstick",
    why: "Endocrine disruptors such as phthalates, parabens, BPA and PFAS can mimic or block your hormones. Small doses matter because hormones work in small doses.",
    swaps: [
      "Replace the product you use most (lotion, shampoo or deodorant) with a fragrance-free version.",
      "Say no to paper receipts, or ask for them by email.",
      "Trade nonstick pans for stainless steel, cast iron or ceramic.",
    ],
  },
  {
    id: "microplastics",
    name: "Microplastics",
    short: "Plastic in your food and water",
    why: "Heat, friction and time shed microscopic plastic particles into food and drinks. Researchers are now finding them throughout the human body.",
    swaps: [
      "Never microwave in plastic. Use glass or ceramic.",
      "Filter your drinking water and carry it in glass or stainless steel.",
      "Store leftovers in glass containers, and let hot food cool before it touches plastic.",
    ],
  },
  {
    id: "metals",
    name: "Heavy Metals",
    short: "Lead, mercury, arsenic and cadmium",
    why: "Metals build up quietly over years from old homes, old dental work, certain fish, rice products and untested water. Your body has a hard time letting them go.",
    swaps: [
      "Choose smaller fish (salmon, sardines, anchovies) over tuna and swordfish.",
      "Cook rice like pasta in extra water and drain it. Rotate in other grains.",
      "Test your water, especially well water or a home built before 1978.",
    ],
  },
];

export const signalSteps: SignalStep[] = [
  {
    id: "S",
    letter: "S",
    name: "Strength In",
    tagline: "You are losing muscle right now.",
    message:
      "After 55, your body sheds muscle unless you demand it back. Do it or watch your body quietly hand your independence back, one pound of muscle at a time.",
    firstMove: "30 grams of protein at every meal. Lift something heavy, heavy for you, twice a week.",
  },
  {
    id: "I",
    letter: "I",
    name: "Ignite Hydration",
    tagline: "Every signal in your body runs on water.",
    message: "Coffee is not water. Boring? Yes. Non-negotiable? Also yes. Your cells can't communicate through sludge.",
    firstMove: "Drink half your body weight in ounces of water, plus a pinch of real salt.",
  },
  {
    id: "G",
    letter: "G",
    name: "Give It the Raw Materials",
    tagline: "You can't build a house without lumber.",
    message:
      "Your mitochondria are trying to make energy out of nothing. Stop buying random pills off an end cap and feed the factories what they actually burn through every day.",
    firstMove: "Magnesium, ubiquinol and the B vitamins, every day, from sources you trust.",
  },
  {
    id: "N",
    letter: "N",
    name: "Native Signals",
    tagline: "The piece almost everybody misses.",
    message:
      "Your cells talk to each other with signaling molecules. With age and stress, that signal fades. Your cells still know what to do, but if the signal is faded, the repair orders never arrive.",
    firstMove: "Support your body's own redox signaling every day. This is the piece that changed everything for me.",
  },
  {
    id: "A",
    letter: "A",
    name: "Anchor Sleep",
    tagline: "Repair happens when you're unconscious. Period.",
    message:
      "Sleeping five broken hours is asking your body to renovate the house while it's still open for business. Guard it like your life depends on it, because it kind of does.",
    firstMove: "Same window every night. Dark room. Seven to eight hours.",
  },
  {
    id: "L",
    letter: "L",
    name: "Let It Work",
    tagline: "Biology doesn't do two weeks.",
    message:
      "Your cells take about 90 days to turn over, and most women bail at week two, right before their body starts rebuilding.",
    firstMove: "Show up daily for 90 days. Then judge.",
  },
];

// ---------- The 7 questions ----------
// Each question is "tap all that apply". Every item belongs to one pillar or one
// S.I.G.N.A.L. letter, so 7 questions still score all 12 areas.
// Part 1 items are exposures (tapping one adds load).
// Part 2 items are habits (tapping one adds signal strength).

export const NONE_ID = "none";

export const questions: Question[] = [
  // ---------- Part 1: Toxic load ----------
  {
    id: "q1",
    part: "load",
    title: "Around your home",
    prompt: "Which of these are part of your normal week?",
    items: [
      { id: "air-scent", category: "air", label: "Scented candles, plug-ins, air fresheners or room sprays" },
      { id: "air-stale", category: "air", label: "A gas stove, windows that rarely open, or no air purifier" },
      { id: "air-smoke", category: "air", label: "Smoke or exhaust: cigarettes, vaping, wildfire smoke, wood fires or heavy traffic" },
      { id: "hor-clean", category: "hormone", label: "Scented cleaning products, dryer sheets or fabric softener" },
      { id: "hor-body", category: "hormone", label: "Fragranced lotion, perfume, nail polish or hair dye" },
    ],
  },
  {
    id: "q2",
    part: "load",
    title: "On your plate",
    prompt: "Which of these sound like you most weeks?",
    items: [
      { id: "pest-produce", category: "pesticides", label: "Most of my fruits and vegetables are not organic" },
      { id: "pest-grain", category: "pesticides", label: "Non-organic cereal, oats, bread, granola or crackers" },
      { id: "pest-yard", category: "pesticides", label: "Weed killer, bug spray, a treated lawn or flea-and-tick products" },
      { id: "upf-package", category: "upf", label: "Meals or snacks from a package, a box or a drive-through" },
      { id: "upf-drinks", category: "upf", label: "Soda, diet soda, sweetened coffee drinks or energy drinks" },
      { id: "upf-labels", category: "upf", label: "Labels with dyes, gums, \"natural flavors\" or seed oils" },
    ],
  },
  {
    id: "q3",
    part: "load",
    title: "In your kitchen",
    prompt: "Which of these happen in your kitchen?",
    items: [
      { id: "mic-heat", category: "microplastics", label: "Heating, microwaving or storing food in plastic" },
      { id: "mic-water", category: "microplastics", label: "Bottled water, or tap water with no filter" },
      { id: "mic-cups", category: "microplastics", label: "Hot drinks from to-go cups, coffee pods or plastic tea bags" },
      { id: "hor-pans", category: "hormone", label: "Nonstick pans, canned drinks, or handling paper receipts" },
    ],
  },
  {
    id: "q4",
    part: "load",
    title: "Hidden sources",
    prompt: "Which of these apply to you?",
    items: [
      { id: "met-fish", category: "metals", label: "Tuna, swordfish or other big fish most weeks" },
      { id: "met-rice", category: "metals", label: "Rice, rice cakes or rice-based snacks most days" },
      { id: "met-home", category: "metals", label: "A home built before 1978, well water, or water I've never tested" },
      { id: "met-powder", category: "metals", label: "Protein powder, cacao or supplements that aren't tested for heavy metals" },
    ],
  },
  // ---------- Part 2: Cell S.I.G.N.A.L. ----------
  {
    id: "q5",
    part: "signal",
    title: "Fuel and movement",
    prompt: "Which of these do you do on most days?",
    items: [
      { id: "s-protein", category: "S", label: "About 30 grams of protein at each meal" },
      { id: "s-lift", category: "S", label: "Lift something heavy (weights, bands or bodyweight) at least twice a week" },
      { id: "i-water", category: "I", label: "Drink about half my body weight in ounces of plain water" },
      { id: "i-salt", category: "I", label: "Add electrolytes or a pinch of real salt to my water" },
      { id: "g-nutrients", category: "G", label: "Take magnesium, ubiquinol (CoQ10) and B vitamins on purpose" },
      { id: "g-energy", category: "G", label: "Have steady energy at 3 p.m. without caffeine or sugar" },
    ],
  },
  {
    id: "q6",
    part: "signal",
    title: "Recovery and sleep",
    prompt: "Which of these are true for you?",
    items: [
      { id: "n-bounce", category: "N", label: "I bounce back from a hard workout, a bad night or a stressful week within a day or two" },
      { id: "n-decade", category: "N", label: "My body repairs and recovers about as well as it did ten years ago" },
      { id: "a-hours", category: "A", label: "I sleep seven to eight hours most nights" },
      { id: "a-routine", category: "A", label: "I go to bed and wake up at the same times, in a dark room" },
    ],
  },
  {
    id: "q7",
    part: "signal",
    title: "Sticking with it",
    prompt: "When you start something new for your health, which of these sound like you?",
    items: [
      { id: "l-90", category: "L", label: "I stick with a new habit for at least 90 days" },
      { id: "l-track", category: "L", label: "I track how I feel over weeks and months, not just the first few days" },
    ],
  },
];

// ---------- Scoring ----------

/** Question id → the item ids tapped (or [NONE_ID]). */
export type Answers = Record<string, string[]>;

export interface CategoryScore {
  id: string;
  /** Items tapped in this category. */
  score: number;
  /** Items in this category. */
  max: number;
  /** 0–100: share of items tapped. Load: higher = more exposure. Signal: higher = stronger. */
  pct: number;
}

const allItems = (part: PartId) => questions.filter((q) => q.part === part).flatMap((q) => q.items);

function scoreCategory(part: PartId, id: string, answers: Answers): CategoryScore {
  const tapped = new Set(Object.values(answers).flat());
  const items = allItems(part).filter((i) => i.category === id);
  const score = items.filter((i) => tapped.has(i.id)).length;
  return { id, score, max: items.length, pct: Math.round((score / items.length) * 100) };
}

export type LoadLevel = "Light" | "Moderate" | "Heavy";
export type SignalLevel = "Strong" | "Fading" | "Faint";

export const loadLevel = (pct: number): LoadLevel => (pct < 30 ? "Light" : pct < 60 ? "Moderate" : "Heavy");
/** Signal strength percentage (100 = strongest). */
export const signalLevel = (strengthPct: number): SignalLevel =>
  strengthPct >= 67 ? "Strong" : strengthPct >= 34 ? "Fading" : "Faint";

export interface Profile {
  id: string;
  name: string;
  summary: string;
}

const profiles: Record<string, Profile> = {
  clear: {
    id: "clear",
    name: "Clear Signal",
    summary:
      "Your exposures are low and your habits are working. Your body is talking and you're listening. Your job now is to protect that and keep the signal strong as you age.",
  },
  siege: {
    id: "siege",
    name: "Signal Under Siege",
    summary:
      "You're doing a lot of things right, but your environment is loud. Your habits are fighting a toxic load that keeps adding static. Lower the noise and your effort will finally pay off.",
  },
  faded: {
    id: "faded",
    name: "Faded Signal",
    summary:
      "Your exposures aren't the main problem. The repair orders just aren't getting through. Rebuild the habits and restore the signal, and your body has what it needs to do its job.",
  },
  static: {
    id: "static",
    name: "Static on the Line",
    summary:
      "Your body is carrying a real load and the signal is fading. That's not a verdict; it's a starting point. Small, consistent changes on both sides will move you faster than you think.",
  },
};

export interface Results {
  load: CategoryScore[];
  signal: CategoryScore[];
  /** Total toxic load, 0–100 (higher = more exposure). */
  loadPct: number;
  /** Total signal strength, 0–100 (higher = stronger). */
  strengthPct: number;
  profile: Profile;
  topPillars: Pillar[];
  weakSteps: SignalStep[];
}

export function computeResults(answers: Answers): Results {
  const load = pillars.map((p) => scoreCategory("load", p.id, answers));
  const signal = signalSteps.map((s) => scoreCategory("signal", s.id, answers));

  const sum = (xs: CategoryScore[]) => xs.reduce((a, x) => a + x.score, 0);
  const total = (xs: CategoryScore[]) => xs.reduce((a, x) => a + x.max, 0);

  const loadPct = Math.round((sum(load) / total(load)) * 100);
  const strengthPct = Math.round((sum(signal) / total(signal)) * 100);

  const heavy = loadPct >= 50;
  const strong = strengthPct >= 50;
  const profile = profiles[heavy ? (strong ? "siege" : "static") : strong ? "clear" : "faded"];

  // Two heaviest pillars that actually show exposure.
  const topPillars = [...load]
    .sort((a, b) => b.pct - a.pct)
    .filter((c) => c.score > 0)
    .slice(0, 2)
    .map((c) => pillars.find((p) => p.id === c.id)!);

  // Two weakest S.I.G.N.A.L. steps that show room to grow.
  const weakSteps = [...signal]
    .sort((a, b) => a.pct - b.pct)
    .filter((c) => c.pct < 67)
    .slice(0, 2)
    .map((c) => signalSteps.find((s) => s.id === c.id)!);

  return { load, signal, loadPct, strengthPct, profile, topPillars, weakSteps };
}

// ---------- Product support ----------

export interface ProductRec {
  name: string;
  why: string;
}

/**
 * ASEA Redox leads every plan because it supports the N (Native Signals) step.
 * ASEA ENERGY is added only when the Strength In answers show a need.
 * (VIA products are left out for now: Julie doesn't promote them yet.)
 */
export function recommendProducts(results: Results): ProductRec[] {
  const recs: ProductRec[] = [
    {
      name: "ASEA Redox Cell Signaling Supplement",
      why: "The Native Signals piece. The same redox signaling molecules your body already creates, to support the cellular communication that fades with age and stress.",
    },
  ];
  const byId = (xs: CategoryScore[], id: string) => xs.find((x) => x.id === id)!;

  if (byId(results.signal, "S").pct <= 50 && recs.length < 3) {
    recs.push({
      name: "ASEA ENERGY",
      why: "Drink to move. Smooth, sustained fuel for your workout, workday, and everything after.",
    });
  }
  return recs.slice(0, 3);
}

// ---------- Book a call ----------

/** Julie's Calendly page. Name and email are passed along so the booking form is pre-filled. */
export const BOOK_A_CALL_URL = "https://calendly.com/julieh-hansenscalendar";

// ---------- Lead capture ----------

/**
 * PLACEHOLDER: paste the AwesomeCRM inbound webhook URL here.
 * When set, each finished quiz sends the person's name, email, phone and scores to it
 * (as form fields), so Julie gets the contact and the results automatically.
 * While it's empty, nothing is sent anywhere and people still see their results.
 */
export const LEAD_WEBHOOK_URL = "";

// ---------- What redox signaling molecules can do ----------
// Every figure below comes from ASEA's own published material:
// - Aspen study summary (ASEA, US English 04/2026): open-label clinical study,
//   30 healthy adults aged 21–55, ASEA Redox daily for 16 weeks.
// - ASEA Redox Product Info sheet (US English 09/2026): "Systems Activated".
// - "In vitro effect of redox signaling molecules on regulating Nrf2 pathway"
//   (ASEA, US English 02/2024): lab cell studies at the University of Bath and
//   Western Sydney University, plus an 8-week double-blind, placebo-controlled
//   human gene-expression trial.

export interface RedoxBenefit {
  stat: string;
  statLabel: string;
  title: string;
  body: string;
  source: string;
}

export const redoxBenefits: RedoxBenefit[] = [
  {
    stat: "+14.4%",
    statLabel: "glutathione",
    title: "More of your master antioxidant",
    body: "Glutathione is the antioxidant your cells make themselves. It catches free radicals from everyday stressors and turns them into harmless compounds. After 16 weeks of ASEA Redox, glutathione levels went up 14.4%.",
    source: "ASEA Aspen clinical study, 30 healthy adults, 16 weeks",
  },
  {
    stat: "−11.5%",
    statLabel: "IL-6 (average)",
    title: "A healthy inflammatory response",
    body: "IL-6 and IL-1β are markers that climb when your body is under stress. By week 16, IL-6 dropped an average of 11.5%, and IL-1β dropped by nearly 89% in most participants.",
    source: "ASEA Aspen clinical study, 30 healthy adults, 16 weeks",
  },
  {
    stat: "Up to 60%",
    statLabel: "Nrf2 activity",
    title: "Flip on your Nrf2 defense switch",
    body: "Nrf2 is your cells' master switch for defense. When it turns on, your cells boost their own antioxidant defenses. In lab studies, redox signaling molecules raised Nrf2 activity by up to 60%, increased glutathione production by 40% in healthy cells, and restored it by 55% in compromised cells.",
    source: "ASEA Nrf2 summary: lab studies on cells, University of Bath and Western Sydney University",
  },
  {
    stat: "8 weeks",
    statLabel: "human trial",
    title: "Your genes respond, as long as you keep going",
    body: "In an 8-week double-blind, placebo-controlled human trial, drinking redox signaling molecules changed the expression of five genes tied to key pathways, including Nrf2. When people stopped, those genes went back to baseline. Daily use is what keeps the signal on.",
    source: "ASEA Nrf2 summary: 8-week double-blind, placebo-controlled human trial",
  },
];

export const redoxSystems: { name: string; line: string }[] = [
  { name: "Immune function", line: "Help your body help you." },
  { name: "Inflammatory response", line: "Make the day after a hike feel like any other day." },
  { name: "Cellular repair", line: "Bounce back the way you used to." },
  { name: "Cellular energy", line: "Shift the afternoon energy slump from daily to occasional." },
  { name: "Cardiovascular health", line: "Take the stairs without thinking about it." },
  { name: "Recovery", line: "Yesterday's workout doesn't decide what happens today." },
];
