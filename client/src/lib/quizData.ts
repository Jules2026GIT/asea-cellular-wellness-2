/**
 * Cellular Signal Check — quiz content and scoring.
 *
 * Part 1 measures toxic load across six exposure pillars.
 * Part 2 measures the six habits of the Cell S.I.G.N.A.L. Method.
 * Every answer scores 0–3, where 0 is the best case (low exposure / strong habit)
 * and 3 is the worst case (heavy exposure / faded habit).
 */

export type PartId = "load" | "signal";

export interface Option {
  label: string;
  score: 0 | 1 | 2 | 3;
}

export interface Question {
  id: string;
  part: PartId;
  category: string;
  prompt: string;
  options: Option[];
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
      "Your cells talk to each other with signaling molecules. Your body made plenty at 25 and makes a fraction of that at 60. If the signal is faded, the repair orders never arrive.",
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

const freq = (a: string, b: string, c: string, d: string): Option[] => [
  { label: a, score: 0 },
  { label: b, score: 1 },
  { label: c, score: 2 },
  { label: d, score: 3 },
];

export const questions: Question[] = [
  // ---------- Part 1: Toxic load ----------
  {
    id: "air-1",
    part: "load",
    category: "air",
    prompt: "How often do you use scented candles, plug-ins, air fresheners or room sprays at home?",
    options: freq("Never", "Once in a while", "Most weeks", "Every day"),
  },
  {
    id: "air-2",
    part: "load",
    category: "air",
    prompt: "Which best describes the air you breathe most days?",
    options: freq(
      "Fresh: I open windows often or run an air purifier",
      "Average: suburban, and I ventilate now and then",
      "City air, a busy road nearby, or windows rarely open",
      "Heavy traffic or industry nearby, a gas stove, and no filtration",
    ),
  },
  {
    id: "air-3",
    part: "load",
    category: "air",
    prompt: "How much time do you spend in traffic, pumping gas, or near busy roads?",
    options: freq(
      "Almost none",
      "An hour or two a week",
      "Most days, for a short while",
      "Hours every day",
    ),
  },
  {
    id: "air-4",
    part: "load",
    category: "air",
    prompt: "How often are you around smoke: cigarettes, vaping, wildfire smoke, or wood fires?",
    options: freq(
      "Never",
      "A few times a year",
      "Most weeks",
      "Every day",
    ),
  },
  {
    id: "pest-1",
    part: "load",
    category: "pesticides",
    prompt: "How much of the produce you eat is organic or grown without sprays?",
    options: freq("Most of it", "About half", "A little", "Almost none, or I'm not sure"),
  },
  {
    id: "pest-2",
    part: "load",
    category: "pesticides",
    prompt: "How often are weed killers, bug sprays, treated lawns or flea-and-tick products part of your life?",
    options: freq("Never", "Rarely", "Seasonally", "Regularly"),
  },
  {
    id: "pest-3",
    part: "load",
    category: "pesticides",
    prompt: "How often do you wash or soak your fruits and vegetables before eating them?",
    options: freq(
      "Always",
      "Most of the time",
      "Sometimes",
      "Rarely or never",
    ),
  },
  {
    id: "pest-4",
    part: "load",
    category: "pesticides",
    prompt: "How often do you eat non-organic oats, wheat, or grain products like cereal, bread, granola or crackers?",
    options: freq(
      "Rarely",
      "A few times a week",
      "Once a day",
      "At almost every meal",
    ),
  },
  {
    id: "upf-1",
    part: "load",
    category: "upf",
    prompt: "On a typical day, how many of your meals and snacks come from a package, a box or a drive-through?",
    options: freq("None or one", "Two", "Three or four", "Most of what I eat"),
  },
  {
    id: "upf-2",
    part: "load",
    category: "upf",
    prompt: "How often do you drink soda, diet soda, sweetened coffee drinks or energy drinks?",
    options: freq("Rarely", "A few times a week", "Once a day", "Several times a day"),
  },
  {
    id: "upf-3",
    part: "load",
    category: "upf",
    prompt: "How often do you snack on packaged chips, cookies, crackers, candy or protein bars?",
    options: freq(
      "Rarely",
      "A few times a week",
      "Once a day",
      "Several times a day",
    ),
  },
  {
    id: "upf-4",
    part: "load",
    category: "upf",
    prompt: "When you read the labels on the food you buy, how often do you see things you couldn't make in your own kitchen (dyes, gums, \"natural flavors\", seed oils)?",
    options: freq(
      "Rarely. I mostly buy food without labels.",
      "Sometimes",
      "Often",
      "Almost always, or I don't read labels",
    ),
  },
  {
    id: "hor-1",
    part: "load",
    category: "hormone",
    prompt:
      'How many of the personal care products you use daily (lotion, shampoo, makeup, perfume, deodorant) list "fragrance" or "parfum"?',
    options: freq("None", "One or two", "Three or four", "Five or more, or I've never checked"),
  },
  {
    id: "hor-2",
    part: "load",
    category: "hormone",
    prompt: "How often do you handle paper receipts, cook on nonstick pans, or drink from cans?",
    options: freq("Rarely", "Sometimes", "Often", "Every day"),
  },
  {
    id: "hor-3",
    part: "load",
    category: "hormone",
    prompt: "How often do you use scented cleaning products, dryer sheets or fabric softener?",
    options: freq(
      "Never",
      "Once in a while",
      "Most weeks",
      "Every day",
    ),
  },
  {
    id: "hor-4",
    part: "load",
    category: "hormone",
    prompt: "How often do you use nail polish, hair dye, or chemical hair treatments like straightening or perms?",
    options: freq(
      "Never",
      "A few times a year",
      "Every month",
      "Every week or more",
    ),
  },
  {
    id: "mic-1",
    part: "load",
    category: "microplastics",
    prompt: "How often do you heat, microwave or store food in plastic containers?",
    options: freq("Never", "Rarely", "Weekly", "Every day"),
  },
  {
    id: "mic-2",
    part: "load",
    category: "microplastics",
    prompt: "Where does most of your drinking water come from?",
    options: freq(
      "Filtered, in glass or stainless steel",
      "Filtered, but sometimes plastic bottles",
      "Straight from the tap, unfiltered",
      "Plastic water bottles, most days",
    ),
  },
  {
    id: "mic-3",
    part: "load",
    category: "microplastics",
    prompt: "How often do you drink hot drinks from to-go cups, or use pods or plastic tea bags?",
    options: freq(
      "Never",
      "A few times a month",
      "A few times a week",
      "Every day",
    ),
  },
  {
    id: "mic-4",
    part: "load",
    category: "microplastics",
    prompt: "How much of your clothing, bedding and towels are synthetic (polyester, nylon, fleece)?",
    options: freq(
      "Almost none",
      "Some",
      "About half",
      "Most of it",
    ),
  },
  {
    id: "met-1",
    part: "load",
    category: "metals",
    prompt:
      "How often do you eat large fish (tuna, swordfish, king mackerel) or rice-based foods (rice cakes, rice flour, rice protein)?",
    options: freq("Rarely", "A few times a month", "Weekly", "Several times a week"),
  },
  {
    id: "met-2",
    part: "load",
    category: "metals",
    prompt:
      'How many apply to you: a home built before 1978, old "silver" fillings, untested well water, or work or hobbies with metal, paint or soldering?',
    options: freq("None", "One", "Two", "Three or more"),
  },

  {
    id: "met-3",
    part: "load",
    category: "metals",
    prompt: "How often do you use protein powders, chocolate or cacao, or herbal supplements that aren't tested for heavy metals?",
    options: freq(
      "Rarely, or mine are third-party tested",
      "A few times a month",
      "A few times a week",
      "Every day",
    ),
  },
  {
    id: "met-4",
    part: "load",
    category: "metals",
    prompt: "How often do you cook with or eat from aluminum cookware, older ceramic or imported pottery?",
    options: freq(
      "Never",
      "Rarely",
      "Sometimes",
      "Every day",
    ),
  },

  // ---------- Part 2: S.I.G.N.A.L. ----------
  {
    id: "s-1",
    part: "signal",
    category: "S",
    prompt: "How much protein do you get at a typical meal?",
    options: freq("30 grams or more", "About 20 to 30 grams", "About 10 to 20 grams", "Less, or I honestly don't know"),
  },
  {
    id: "s-2",
    part: "signal",
    category: "S",
    prompt: "How often do you lift something heavy (weights, bands, bodyweight work)?",
    options: freq("Twice a week or more", "About once a week", "Now and then", "Never"),
  },
  {
    id: "i-1",
    part: "signal",
    category: "I",
    prompt: "How much plain water do you drink in a day? (Coffee doesn't count.)",
    options: freq(
      "Half my body weight in ounces, or more",
      "Most of the way there",
      "A few glasses",
      "Barely any. Coffee is my water.",
    ),
  },
  {
    id: "i-2",
    part: "signal",
    category: "I",
    prompt: "Do you add electrolytes or a pinch of real salt to your water?",
    options: freq("Daily", "Sometimes", "Rarely", "Never"),
  },
  {
    id: "g-1",
    part: "signal",
    category: "G",
    prompt: "Are you getting magnesium, ubiquinol (CoQ10) and B vitamins on purpose, every day?",
    options: freq(
      "Yes, quality sources, daily",
      "Some of them",
      "Whatever random bottles I have",
      "No",
    ),
  },
  {
    id: "g-2",
    part: "signal",
    category: "G",
    prompt: "How is your energy at 3 p.m.?",
    options: freq("Steady", "A small dip", "A crash. I need caffeine or sugar.", "I'm running on fumes all day"),
  },
  {
    id: "n-1",
    part: "signal",
    category: "N",
    prompt: "How fast do you bounce back from a hard workout, a bad night or a stressful week?",
    options: freq("Within a day", "Two or three days", "About a week", "I never feel fully recovered"),
  },
  {
    id: "n-2",
    part: "signal",
    category: "N",
    prompt: "Compared to ten years ago, how does your body repair and recover?",
    options: freq(
      "About the same",
      "A little slower",
      "Noticeably slower, with more aches",
      "Like my body stopped getting the memo",
    ),
  },
  {
    id: "a-1",
    part: "signal",
    category: "A",
    prompt: "How much sleep do you get most nights?",
    options: freq("7 to 8 solid hours", "6 to 7 hours", "5 to 6 hours", "Under 5, or broken all night"),
  },
  {
    id: "a-2",
    part: "signal",
    category: "A",
    prompt: "Do you go to bed and wake up at the same times, in a dark room?",
    options: freq("Nearly always", "Most nights", "Sometimes", "Rarely"),
  },
  {
    id: "l-1",
    part: "signal",
    category: "L",
    prompt: "When you start a new wellness habit, how long do you usually stick with it?",
    options: freq("90 days or more", "One to two months", "A couple of weeks", "A few days"),
  },
  {
    id: "l-2",
    part: "signal",
    category: "L",
    prompt: "How do you decide whether something is working?",
    options: freq(
      "I track it over months",
      "I give it a few weeks",
      "If I don't feel it in week one, I quit",
      "I'm already on to the next thing",
    ),
  },
];

// ---------- Scoring ----------

export type Answers = Record<string, number>;

export interface CategoryScore {
  id: string;
  score: number;
  max: number;
  /** 0–100 */
  pct: number;
}

function scoreCategory(part: PartId, id: string, answers: Answers): CategoryScore {
  const qs = questions.filter((q) => q.part === part && q.category === id);
  const score = qs.reduce((sum, q) => sum + (answers[q.id] ?? 0), 0);
  const max = qs.length * 3;
  return { id, score, max, pct: Math.round((score / max) * 100) };
}

export type LoadLevel = "Light" | "Moderate" | "Heavy";
export type SignalLevel = "Strong" | "Fading" | "Faint";

export const loadLevel = (pct: number): LoadLevel => (pct < 34 ? "Light" : pct < 67 ? "Moderate" : "Heavy");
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
  const strengthPct = 100 - Math.round((sum(signal) / total(signal)) * 100);

  const heavy = loadPct >= 50;
  const strong = strengthPct >= 50;
  const profile = profiles[heavy ? (strong ? "siege" : "static") : strong ? "clear" : "faded"];

  // Two heaviest pillars that actually show exposure.
  const topPillars = [...load]
    .sort((a, b) => b.score - a.score)
    .filter((c) => c.score > 0)
    .slice(0, 2)
    .map((c) => pillars.find((p) => p.id === c.id)!);

  // Two weakest S.I.G.N.A.L. steps that show room to grow.
  const weakSteps = [...signal]
    .sort((a, b) => b.score - a.score)
    .filter((c) => c.score >= 2)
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
 * Other products are added only where the answers show a need.
 */
export function recommendProducts(results: Results): ProductRec[] {
  const recs: ProductRec[] = [
    {
      name: "ASEA Redox Cell Signaling Supplement",
      why: "The Native Signals piece. Bioidentical redox signaling molecules to support the cellular communication you made plenty of at 25.",
    },
  ];
  const byId = (xs: CategoryScore[], id: string) => xs.find((x) => x.id === id)!;

  if (byId(results.signal, "G").score >= 2) {
    recs.push({
      name: "VIA SOURCE",
      why: "Give It the Raw Materials: a whole-food micronutrient complex instead of random pills off an end cap.",
    });
  }
  if (byId(results.load, "upf").score >= 3) {
    recs.push({
      name: "VIA BIOME",
      why: "Ultra-processed food takes a toll on the gut. A full-spectrum prebiotic and probiotic helps you rebuild.",
    });
  }
  if (byId(results.signal, "S").score >= 3 && recs.length < 3) {
    recs.push({
      name: "ASEA ENERGY",
      why: "Strength In: smooth, sustained fuel so you actually show up for the two heavy sessions a week.",
    });
  }
  if (recs.length < 3 && byId(results.load, "metals").score + byId(results.load, "hormone").score >= 6) {
    recs.push({
      name: "VIA OMEGA",
      why: "Essential fatty acids for heart and brain, from a cleaner source than the big fish on your plate.",
    });
  }
  return recs.slice(0, 3);
}

// ---------- Book a call ----------

/**
 * PLACEHOLDER: paste Julie's booking link here (Calendly, AwesomeCRM, etc.).
 * While it's empty, the "Book a call" button shows a "coming soon" message.
 */
export const BOOK_A_CALL_URL = "";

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
    body: "Nrf2 is your cells' master switch for defense. When it turns on, your cells make their own antioxidant and detox proteins. In lab studies, redox signaling molecules raised Nrf2 activity by up to 60%, increased glutathione production by 40% in healthy cells, and restored it by 55% in compromised cells.",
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
