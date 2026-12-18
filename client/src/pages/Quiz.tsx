/**
 * Cellular Signal Check — a two-part, 7-question quiz built on the Living Signal design system.
 * Part 1 scores toxic load across six pillars; Part 2 scores the Cell S.I.G.N.A.L. Method.
 * Before the results, people leave their name, email and phone (sent to the CRM webhook).
 */
import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, CalendarDays, Check, RotateCcw } from "lucide-react";
import { toast } from "sonner";
import {
  type Answers,
  BOOK_A_CALL_URL,
  LEAD_WEBHOOK_URL,
  NONE_ID,
  redoxBenefits,
  redoxSystems,
  computeResults,
  loadLevel,
  pillars,
  questions,
  recommendProducts,
  signalLevel,
  signalSteps,
} from "@/lib/quizData";
import "../quiz.css";

const brandLogo = "/manus-storage/BeyondNutritionPurpleName_e9a23984.png";
const STORAGE_KEY = "signal-check-v2";

type Stage = "intro" | "questions" | "bridge" | "gate" | "results";

export interface Lead {
  name: string;
  email: string;
  phone: string;
}

const firstSignalIndex = questions.findIndex((q) => q.part === "signal");

/** Plain-text summary of the results, for Julie. */
function resultsSummary(answers: Answers) {
  const r = computeResults(answers);
  return [
    `Profile: ${r.profile.name}`,
    `Toxic load: ${r.loadPct}% (${loadLevel(r.loadPct)})`,
    `Signal strength: ${r.strengthPct}% (${signalLevel(r.strengthPct)})`,
    "Toxic load by pillar:",
    ...r.load.map((c) => `- ${pillars.find((p) => p.id === c.id)!.name}: ${loadLevel(c.pct)}`),
    "S.I.G.N.A.L. by step:",
    ...r.signal.map((c) => {
      const st = signalSteps.find((x) => x.id === c.id)!;
      return `- ${st.letter} ${st.name}: ${signalLevel(c.pct)}`;
    }),
  ].join("\n");
}

/** Sends the contact and scores to the CRM webhook, if one is set. */
function sendLead(lead: Lead, answers: Answers) {
  if (!LEAD_WEBHOOK_URL) return;
  const r = computeResults(answers);
  const [first, ...rest] = lead.name.trim().split(/\s+/);
  const body = new URLSearchParams({
    first_name: first ?? "",
    last_name: rest.join(" "),
    full_name: lead.name.trim(),
    email: lead.email.trim(),
    phone: lead.phone.trim(),
    source: "Cellular Signal Check quiz",
    profile: r.profile.name,
    toxic_load_pct: String(r.loadPct),
    toxic_load_level: loadLevel(r.loadPct),
    signal_strength_pct: String(r.strengthPct),
    signal_strength_level: signalLevel(r.strengthPct),
    loudest_pillars: r.topPillars.map((p) => p.name).join(", "),
    weakest_steps: r.weakSteps.map((s) => `${s.letter} ${s.name}`).join(", "),
    results_summary: resultsSummary(answers),
  });
  // A simple form post: the CRM receives it without the browser needing a reply.
  fetch(LEAD_WEBHOOK_URL, { method: "POST", mode: "no-cors", body }).catch(() => {});
}

function Bar({ pct, tone }: { pct: number; tone: "load" | "signal" }) {
  return (
    <span className={`quiz-bar quiz-bar--${tone}`} aria-hidden="true">
      <span style={{ width: `${Math.max(pct, 3)}%` }} />
    </span>
  );
}

export default function Quiz() {
  const [stage, setStage] = useState<Stage>("intro");
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [lead, setLead] = useState<Lead | null>(null);

  // Restore a finished quiz so a refresh doesn't lose the results.
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "null");
      if (saved?.lead && questions.every((q) => Array.isArray(saved.answers?.[q.id]) && saved.answers[q.id].length)) {
        setAnswers(saved.answers);
        setLead(saved.lead);
        setStage("results");
      }
    } catch {
      /* ignore */
    }
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [stage, index]);

  const question = questions[index];
  const done = stage === "gate" ? questions.length : index;
  const progress = Math.round((done / questions.length) * 100);
  const picked = answers[question?.id] ?? [];

  const toggle = (id: string) => {
    let next: string[];
    if (id === NONE_ID) next = picked.includes(NONE_ID) ? [] : [NONE_ID];
    else {
      const rest = picked.filter((x) => x !== NONE_ID);
      next = rest.includes(id) ? rest.filter((x) => x !== id) : [...rest, id];
    }
    setAnswers({ ...answers, [question.id]: next });
  };

  const next = () => {
    if (!picked.length) return;
    if (index === questions.length - 1) setStage("gate");
    else if (index + 1 === firstSignalIndex) {
      setIndex(index + 1);
      setStage("bridge");
    } else setIndex(index + 1);
  };

  const submitLead = (l: Lead) => {
    setLead(l);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ answers, lead: l }));
    } catch {
      /* ignore */
    }
    sendLead(l, answers);
    setStage("results");
  };

  const back = () => {
    if (stage === "gate") {
      setStage("questions");
    } else if (stage === "bridge") {
      setIndex(firstSignalIndex - 1);
      setStage("questions");
    } else if (index === firstSignalIndex) {
      setStage("bridge");
    } else if (index === 0) {
      setStage("intro");
    } else {
      setIndex(index - 1);
    }
  };

  const restart = () => {
    localStorage.removeItem(STORAGE_KEY);
    setAnswers({});
    setLead(null);
    setIndex(0);
    setStage("intro");
  };

  return (
    <div className="quiz-shell">
      <header className="quiz-header">
        <a href="/" className="quiz-home" aria-label="Back to the main site">
          <img src={brandLogo} alt="Beyond Nutrition with Julie Hansen" />
        </a>
        {stage === "questions" || stage === "bridge" || stage === "gate" ? (
          <div className="quiz-progress" aria-label={`${progress}% complete`}>
            <span className="quiz-progress-label">{progress}%</span>
            <Bar pct={progress} tone="signal" />
          </div>
        ) : (
          <a href="/" className="quiz-exit">
            Main site <ArrowRight size={14} />
          </a>
        )}
      </header>

      <main className={`quiz-main ${stage === "intro" ? "quiz-main--intro" : ""}`}>
        {stage === "intro" && <Intro onStart={() => setStage("questions")} />}

        {stage === "bridge" && (
          <section className="quiz-card quiz-card--bridge">
            <p className="eyebrow eyebrow--light">Part 1 complete</p>
            <h1>
              That was the <em>noise.</em>
              <br />
              Now let's check the signal.
            </h1>
            <p className="quiz-lede">
              Six habits from the Cell S.I.G.N.A.L. Method. Answer for the life you're actually living, not the one
              you're planning to start Monday.
            </p>
            <div className="signal-letters" aria-hidden="true">
              {signalSteps.map((s) => (
                <span key={s.id}>{s.letter}</span>
              ))}
            </div>
            <div className="quiz-actions">
              <button type="button" className="quiz-back quiz-back--light" onClick={back}>
                <ArrowLeft size={16} /> Back
              </button>
              <button type="button" className="button button--signal" onClick={() => setStage("questions")}>
                Start Part 2 <ArrowRight size={18} />
              </button>
            </div>
          </section>
        )}

        {stage === "questions" && (
          <section className="quiz-card" key={question.id}>
            <p className="eyebrow">{question.part === "load" ? "Part 1 / The noise" : "Part 2 / Cell S.I.G.N.A.L."}</p>
            <p className="quiz-category">{question.title}</p>
            <h1 className="quiz-question">{question.prompt}</h1>
            <p className="quiz-hint">Tap all that apply.</p>
            <div className="quiz-options" role="group" aria-label={question.prompt}>
              {[...question.items, { id: NONE_ID, category: "", label: "None of these" }].map((item) => {
                const selected = picked.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="checkbox"
                    aria-checked={selected}
                    className={`quiz-option quiz-option--check ${selected ? "quiz-option--selected" : ""} ${
                      item.id === NONE_ID ? "quiz-option--none" : ""
                    }`}
                    onClick={() => toggle(item.id)}
                  >
                    <span className="quiz-option-dot">{selected && <Check size={13} />}</span>
                    {item.label}
                  </button>
                );
              })}
            </div>
            <div className="quiz-actions">
              <button type="button" className="quiz-back" onClick={back}>
                <ArrowLeft size={16} /> Back
              </button>
              <span className="quiz-count">
                {index + 1} of {questions.length}
              </span>
              <button type="button" className="button button--signal" onClick={next} disabled={!picked.length}>
                {index === questions.length - 1 ? "See my results" : "Next"} <ArrowRight size={18} />
              </button>
            </div>
          </section>
        )}

        {stage === "gate" && <LeadGate onSubmit={submitLead} onBack={back} />}

        {stage === "results" && <ResultsView answers={answers} lead={lead} onRestart={restart} />}
      </main>

      <footer className="quiz-footer">
        <p>
          This quiz is for education and self-reflection only. It is not medical advice and is not intended to diagnose,
          treat, cure or prevent any disease. These statements have not been evaluated by the FDA. Talk with your
          healthcare provider before making changes.
        </p>
        <p>© {new Date().getFullYear()} Beyond Nutrition with Julie Hansen. Independent ASEA Brand Partner.</p>
      </footer>
    </div>
  );
}

function Intro({ onStart }: { onStart: () => void }) {
  return (
    <section className="quiz-intro">
      <div className="quiz-intro-copy">
        <p className="eyebrow eyebrow--light">The Cellular Signal Check</p>
        <h1>
          Your body is trying to <em>tell you something.</em>
        </h1>
        <p className="quiz-lede">
          Nobody's coming to fix this for you. Not your doctor, not another supplement haul, not a magic detox tea. In
          about two minutes, find out how much static your body is carrying and how strong your signal is underneath it.
        </p>
        <button type="button" className="button button--signal" onClick={onStart}>
          Start the quiz <ArrowRight size={18} />
        </button>
        <p className="quiz-meta">{questions.length} questions · about 2 minutes · instant results</p>
      </div>
      <div className="quiz-intro-parts">
        <div>
          <span className="quiz-part-num">Part 1</span>
          <h2>The noise</h2>
          <p>Your toxic load across six everyday exposures.</p>
          <ul>
            {pillars.map((p) => (
              <li key={p.id}>{p.name}</li>
            ))}
          </ul>
        </div>
        <div>
          <span className="quiz-part-num">Part 2</span>
          <h2>The signal</h2>
          <p>The six habits of the Cell S.I.G.N.A.L. Method.</p>
          <ul className="quiz-signal-list">
            {signalSteps.map((s) => (
              <li key={s.id}>
                <b>{s.letter}</b> {s.name}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function LeadGate({ onSubmit, onBack }: { onSubmit: (l: Lead) => void; onBack: () => void }) {
  const [form, setForm] = useState<Lead>({ name: "", email: "", phone: "" });
  const set = (k: keyof Lead) => (e: React.ChangeEvent<HTMLInputElement>) => setForm({ ...form, [k]: e.target.value });
  return (
    <section className="quiz-card">
      <p className="eyebrow">Your results are ready</p>
      <h1 className="quiz-question">Where can Julie reach you?</h1>
      <p className="quiz-lede quiz-lede--dark">
        Enter your details to see your Cellular Signal Check. Julie will get a copy too, so she can walk you through it.
      </p>
      <form
        className="lead-form"
        onSubmit={(e) => {
          e.preventDefault();
          onSubmit(form);
        }}
      >
        <label>
          First and last name
          <input id="lead-name" required autoComplete="name" value={form.name} onChange={set("name")} />
        </label>
        <label>
          Email
          <input id="lead-email" type="email" required autoComplete="email" value={form.email} onChange={set("email")} />
        </label>
        <label>
          <span>
            Phone <span className="lead-optional">(optional)</span>
          </span>
          <input id="lead-phone" type="tel" autoComplete="tel" value={form.phone} onChange={set("phone")} />
        </label>
        <p className="lead-consent">
          By continuing, you agree that Julie Hansen may contact you by email, phone or text about your results. You can
          opt out anytime.
        </p>
        <div className="quiz-actions">
          <button type="button" className="quiz-back" onClick={onBack}>
            <ArrowLeft size={16} /> Back
          </button>
          <button type="submit" className="button button--signal">
            Show my results <ArrowRight size={18} />
          </button>
        </div>
      </form>
    </section>
  );
}

function bookingUrl(lead: Lead | null) {
  if (!BOOK_A_CALL_URL || !lead) return BOOK_A_CALL_URL;
  const q = new URLSearchParams({ name: lead.name.trim(), email: lead.email.trim() });
  return `${BOOK_A_CALL_URL}?${q}`;
}

function ResultsView({ answers, lead, onRestart }: { answers: Answers; lead: Lead | null; onRestart: () => void }) {
  const results = useMemo(() => computeResults(answers), [answers]);
  const products = useMemo(() => recommendProducts(results), [results]);
  const firstName = lead?.name.trim().split(/\s+/)[0];

  return (
    <div className="quiz-results">
      <section className="results-hero">
        <p className="eyebrow eyebrow--light">{firstName ? `${firstName}, here is your` : "Your"} Cellular Signal Check</p>
        <h1>{results.profile.name}</h1>
        <p className="quiz-lede">{results.profile.summary}</p>
        <div className="results-gauges">
          <div>
            <span className="gauge-label">Toxic load</span>
            <strong>{results.loadPct}%</strong>
            <span className="gauge-level">{loadLevel(results.loadPct)}</span>
            <Bar pct={results.loadPct} tone="load" />
          </div>
          <div>
            <span className="gauge-label">Signal strength</span>
            <strong>{results.strengthPct}%</strong>
            <span className="gauge-level">{signalLevel(results.strengthPct)}</span>
            <Bar pct={results.strengthPct} tone="signal" />
          </div>
        </div>
      </section>

      <section className="results-grid">
        <div className="results-panel">
          <p className="eyebrow">Part 1 / The noise</p>
          <h2>Toxic load by pillar</h2>
          <ul className="results-list">
            {results.load.map((c) => {
              const p = pillars.find((x) => x.id === c.id)!;
              return (
                <li key={c.id}>
                  <div className="results-row">
                    <span>{p.name}</span>
                    <span className={`level level--${loadLevel(c.pct).toLowerCase()}`}>{loadLevel(c.pct)}</span>
                  </div>
                  <Bar pct={c.pct} tone="load" />
                </li>
              );
            })}
          </ul>
        </div>
        <div className="results-panel">
          <p className="eyebrow">Part 2 / The signal</p>
          <h2>Your S.I.G.N.A.L.</h2>
          <ul className="results-list">
            {results.signal.map((c) => {
              const s = signalSteps.find((x) => x.id === c.id)!;
              const strength = c.pct;
              return (
                <li key={c.id}>
                  <div className="results-row">
                    <span>
                      <b className="results-letter">{s.letter}</b> {s.name}
                    </span>
                    <span className={`level level--${signalLevel(strength).toLowerCase()}`}>
                      {signalLevel(strength)}
                    </span>
                  </div>
                  <Bar pct={strength} tone="signal" />
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {results.topPillars.length > 0 && (
        <section className="results-section">
          <p className="eyebrow">Lower the noise</p>
          <h2>
            Where your static is <em>loudest</em>
          </h2>
          <div className="results-cards">
            {results.topPillars.map((p) => (
              <article key={p.id} className="results-card">
                <h3>{p.name}</h3>
                <p>{p.why}</p>
                <p className="results-card-kicker">Three swaps to start this week</p>
                <ol>
                  {p.swaps.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ol>
              </article>
            ))}
          </div>
        </section>
      )}

      <section className="results-section">
        <p className="eyebrow">Strengthen the signal</p>
        <h2>
          {results.weakSteps.length > 0 ? (
            <>
              Your body is asking for <em>this</em> first
            </>
          ) : (
            <>
              Your signal is <em>strong.</em> Protect it.
            </>
          )}
        </h2>
        <div className="results-cards">
          {(results.weakSteps.length > 0
            ? results.weakSteps
            : signalSteps.filter((s) => s.id === "N" || s.id === "L")
          ).map((s) => (
            <article key={s.id} className="results-card results-card--signal">
              <span className="results-card-letter">{s.letter}</span>
              <h3>{s.name}</h3>
              <p className="results-card-tagline">{s.tagline}</p>
              <p>{s.message}</p>
              <p className="results-card-kicker">Your first move</p>
              <p className="results-card-move">{s.firstMove}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="results-section redox-section">
        <p className="eyebrow">The missing piece</p>
        <h2>
          What redox signaling molecules can do <em>for you</em>
        </h2>
        <p className="redox-intro">
          {results.topPillars.length > 0 ? (
            <>
              Your loudest exposures, <strong>{results.topPillars.map((p) => p.name).join(" and ")}</strong>, add
              oxidative stress to your cells every day.{" "}
            </>
          ) : (
            <>Even with a light toxic load, everyday life adds oxidative stress to your cells. </>
          )}
          You can't avoid every toxin. But your body has its own defense system, and it runs on signals: redox
          signaling molecules tell your cells when to defend, repair and recover. Here's what the research on ASEA
          Redox shows.
        </p>
        <div className="redox-stats">
          {redoxBenefits.map((b) => (
            <article key={b.title} className="redox-stat">
              <strong>{b.stat}</strong>
              <span className="redox-stat-label">{b.statLabel}</span>
              <h3>{b.title}</h3>
              <p>{b.body}</p>
              <span className="redox-source">Source: {b.source}*</span>
            </article>
          ))}
        </div>
        <div className="redox-systems">
          <p className="results-card-kicker">Six systems redox signaling activates</p>
          <ul>
            {redoxSystems.map((sys, i) => (
              <li key={sys.name}>
                <span className="redox-num">0{i + 1}</span>
                <b>{sys.name}</b>
                <span>{sys.line}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="redox-callouts">
          <p>
            <b>Nothing foreign.</b> ASEA Redox is refined salt and purified water, transformed into the same redox
            signaling molecules your cells already make. No fillers, additives or flavoring.
          </p>
          <p>
            <b>Safe and well tolerated.</b> In the 16-week study, blood tests (cholesterol, blood sugar, liver, kidney,
            blood counts) stayed in normal ranges, and no adverse effects were reported.
          </p>
          <p>
            <b>Built for the 90 days.</b> The positive changes showed up between day 60 and day 120. That's exactly why
            the L in S.I.G.N.A.L. is <em>Let It Work.</em>
          </p>
        </div>
        <p className="redox-footnote">
          *Clinical figures: ASEA Aspen study, an open-label clinical study of 30 healthy adults aged 21 to 55 who drank
          ASEA Redox daily for 16 weeks. Nrf2 and lab glutathione figures: in vitro (lab cell) studies at the
          University of Bath and Western Sydney University, not human studies. Gene expression: an 8-week double-blind,
          placebo-controlled human trial. All from ASEA's published study summaries. These statements have not been evaluated by the Food and Drug
          Administration. This product is not intended to diagnose, treat, cure or prevent any disease.
        </p>
      </section>

      <section className="results-support">
        <div>
          <p className="eyebrow eyebrow--light">Support your plan</p>
          <h2>
            The products I'd look at <em>for you</em>
          </h2>
          <p className="quiz-lede">
            Habits come first. These support the habits; they don't replace them. Order through me, Julie: on our
            call I'll set up your account and make sure you get every sign-up saving available.
          </p>
        </div>
        <ul className="support-list">
          {products.map((p) => (
            <li key={p.name}>
              <strong>{p.name}</strong>
              <span>{p.why}</span>
            </li>
          ))}
        </ul>
      </section>

      <section id="book-a-call" className="book-call">
        <div>
          <p className="eyebrow eyebrow--light">Your next step</p>
          <h2>
            Talk through your score <em>with Julie</em>
          </h2>
          <p className="quiz-lede">
            Book a free call and we'll go over your results together: where your static is loudest, which S.I.G.N.A.L.
            step to start with, and whether redox signaling makes sense for you. No pressure, just a plan.
          </p>
        </div>
        <div className="book-call-action">
          <a
            className="button button--signal"
            href={bookingUrl(lead) || "#book-a-call"}
            target={BOOK_A_CALL_URL ? "_blank" : undefined}
            rel={BOOK_A_CALL_URL ? "noreferrer" : undefined}
            onClick={(e) => {
              if (!BOOK_A_CALL_URL) {
                e.preventDefault();
                toast("Booking link coming soon.");
              }
            }}
          >
            <CalendarDays size={18} /> Book a call to discuss my score
          </a>
          <span className="book-call-note">Pick a time that works for you. Julie will have your results in front of her.</span>
        </div>
      </section>

      <section className="results-close">
        <span className="results-card-letter">L</span>
        <h2>
          Now, <em>let it work.</em>
        </h2>
        <p>
          This is where 90% of women quit. Your cells take about 90 days to turn over. Show up daily for 90, then take
          this quiz again and compare. Stop outsourcing this to the next pill. Start listening to your body. The signal is
          already there.
        </p>
        <div className="quiz-actions quiz-actions--center">
          <button type="button" className="quiz-back" onClick={onRestart}>
            <RotateCcw size={15} /> Retake the quiz
          </button>
        </div>
      </section>
    </div>
  );
}
