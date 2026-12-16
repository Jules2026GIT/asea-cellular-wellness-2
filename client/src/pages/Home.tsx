/**
 * Design: The Living Signal — a deep-navy biophilic scientific editorial experience.
 * Reinforce the design philosophy with luminous signal motifs, asymmetric editorial layouts,
 * ample mineral-white space, restrained product color accents, and human-centered science.
 */
import { useEffect, useState } from "react";
import {
  ArrowDownRight,
  ArrowRight,
  ChevronRight,
  Menu,
  MoveUpRight,
  X,
} from "lucide-react";

const assets = {
  hero: "/manus-storage/asea-hero-living-signal_1581fc59.jpg",
  water: "/manus-storage/asea-cellular-water_9ef5c717.jpg",
  goldStillLife: "/manus-storage/asea-gold-recovery-stilllife_7ade24e3.jpg",
  skin: "/manus-storage/asea-skin-ritual_37ed8cf7.jpg",
  signalMark: "/manus-storage/asea-signal-mark_e33b7733.png",
  redox: "/manus-storage/asearedoxsmallflyerusen_b76b22e0.png",
  gold: "/manus-storage/redoxgoldfallinggoldflakestouchup_7a4505fb.png",
  goldTube: "/manus-storage/redoxgoldflatlay1clipped_6f505fb9.png",
  renu28: "/manus-storage/renu28brochureusen_1f216f06.png",
  renuAdvanced: "/manus-storage/renuadvancedhydratingcreamus_ab081f5f.png",
  radiance: "/manus-storage/redox-radiance-set-8-graphics_1080x1080_94077f39.png",
  brandLogo: "/manus-storage/BeyondNutritionPurpleName_e9a23984.png",
  redoxFocus: "/manus-storage/ars-graphic-7_1080x1920_6f3bc84f.png",
  biome: "/manus-storage/biome_950a9d14.png",
  renu28Cutout: "/manus-storage/renu28-studiousgbl-foroncolor_13ebd75d.png",
  recoveryProof: "/manus-storage/redoxgoldcomparisonshareable_69932f28.png",
  energy: "/manus-storage/energy_energyfeatures_carouselimage5_24d994de.png",
  mind: "/manus-storage/mind_mind_productonwhite_shopimage_2fbb142d.png",
  mood: "/manus-storage/mood_mood_productonwhite_shopimage_4593a183.png",
  radianceProduct: "/manus-storage/radiance_radiance_productonwhite_shopimage_5832cf1c.png",
};

const performance = [
  {
    name: "ENERGY",
    line: "Drink to move",
    note: "Smooth, sustained fuel for your workout, workday, and everything after.",
    tone: "energy",
    productImage: assets.energy,
  },
  {
    name: "MIND",
    line: "Drink to think",
    note: "A targeted blend for clarity, concentration, and cognitive support.",
    tone: "mind",
    productImage: assets.mind,
  },
  {
    name: "MOOD",
    line: "Drink to feel",
    note: "Adaptogenic support for a centered, more resilient everyday rhythm.",
    tone: "mood",
    productImage: assets.mood,
  },
  {
    name: "RADIANCE",
    line: "Drink to shine",
    note: "Plant-based collagen support for your skin, hair, and nails.",
    tone: "radiance",
    productImage: assets.radianceProduct,
  },
];

const via = [
  ["SOURCE", "Whole-food micronutrient complex", "01"],
  ["BIOME", "Full-spectrum prebiotic + probiotic", "02"],
  ["OMEGA", "Essential fatty acids for heart + brain", "03"],
  ["LIFEMAX", "Active lifestyle + vitality formula", "04"],
];

function SignalMark({ inverse = false }: { inverse?: boolean }) {
  return (
    <span className={`signal-mark ${inverse ? "signal-mark--inverse" : ""}`} aria-hidden="true">
      <span />
      <span />
      <span />
    </span>
  );
}

function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return <p className={`eyebrow ${light ? "eyebrow--light" : ""}`}>{children}</p>;
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const updateNav = () => setScrolled(window.scrollY > 32);
    updateNav();
    window.addEventListener("scroll", updateNav, { passive: true });
    return () => window.removeEventListener("scroll", updateNav);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell">
      <header className={`site-nav ${scrolled ? "site-nav--scrolled" : ""}`}>
        <div className="nav-brand-stack">
          <a className="asea-brand" href="#top" aria-label="ASEA cellular wellness home" onClick={closeMenu}>
            <SignalMark inverse={!scrolled} />
            <span><strong>ASEA</strong><small>Cellular wellness</small></span>
          </a>
          <span className="nav-brand-separator" aria-hidden="true" />
          <a className="brand brand--official" href="#top" aria-label="Beyond Nutrition with Julie Hansen home" onClick={closeMenu}>
            <img className="brand-logo" src={assets.brandLogo} alt="Beyond Nutrition with Julie Hansen" />
          </a>
        </div>

        <nav className={`nav-links ${menuOpen ? "nav-links--open" : ""}`} aria-label="Primary navigation">
          <a href="#science" onClick={closeMenu}>The Science</a>
          <a href="#ecosystem" onClick={closeMenu}>Product Ecosystem</a>
          <a href="#performance" onClick={closeMenu}>Performance</a>
          <a href="#via" onClick={closeMenu}>VIA Nutrition</a>
          <a href="/quiz" onClick={closeMenu}>Signal Quiz</a>
          <a className="nav-cta" href="#foundation" onClick={closeMenu}>
            Start with Redox <ArrowRight size={15} />
          </a>
        </nav>

        <button
          className="menu-toggle"
          type="button"
          onClick={() => setMenuOpen((value) => !value)}
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </header>

      <main id="top">
        <section className="hero-section">
          <div className="hero-art" aria-hidden="true">
            <img src={assets.hero} alt="" />
            <div className="hero-art-wash" />
            <div className="hero-signal hero-signal--one" />
            <div className="hero-signal hero-signal--two" />
            <div className="hero-signal hero-signal--three" />
          </div>

          <div className="hero-copy content-wrap">
            <Eyebrow light>Cellular wellness / made visible</Eyebrow>
            <h1>Potential, <em>powered</em> at the cellular level.</h1>
            <p className="hero-lede">
              ASEA brings together singular redox technology and everyday wellness rituals to help you move, think, recover, and glow from within.
            </p>
            <div className="hero-actions">
              <a className="button button--signal" href="#foundation">
                Explore your foundation <ArrowDownRight size={18} />
              </a>
              <a className="text-link text-link--light" href="/quiz">
                Take the Signal Check <ChevronRight size={17} />
              </a>
            </div>
          </div>

          <div className="hero-meta hero-meta--left">Signal system / 01</div>
          <div className="hero-meta hero-meta--right">
            <span>Redox technology</span>
            <span className="hero-meta-line" />
            <span>Inside out</span>
          </div>
        </section>

        <section className="intro-strip" aria-label="ASEA unique technology statement">
          <div className="content-wrap intro-strip-grid">
            <p className="intro-statement">There are countless wellness companies. There is only <em>one</em> ASEA.</p>
            <p className="intro-detail">
              A patented redox platform, available exclusively through ASEA, designed to support the body’s native cellular communication.
            </p>
            <a className="round-link" href="#science" aria-label="Read how redox works"><ArrowDownRight size={22} /></a>
          </div>
        </section>

        <section id="science" className="science-section section-pad">
          <div className="content-wrap science-grid">
            <div className="science-label-col">
              <Eyebrow>Why redox / 01</Eyebrow>
              <div className="axis-word">SIGNAL</div>
            </div>
            <div className="science-main">
              <h2>Your body already knows <em>what to do.</em></h2>
              <p className="section-intro">
                Redox molecules are native to your cells. They act as molecular messengers — helping the systems that govern repair, defense, energy, and daily function communicate with greater precision.
              </p>
              <div className="science-points">
                <article>
                  <span className="point-number">01</span>
                  <h3>Native by design</h3>
                  <p>ASEA Redox is built around bioidentical redox signaling molecules — a remarkable wellness technology that works alongside your body’s natural processes.</p>
                </article>
                <article>
                  <span className="point-number">02</span>
                  <h3>Beyond a supplement</h3>
                  <p>Not a vitamin, mineral, or drug. It is a foundational approach to supporting the conversations happening inside your body every day.</p>
                </article>
              </div>
            </div>
            <div className="science-visual" aria-label="Abstract cellular signaling visual">
              <img src={assets.water} alt="Abstract blue water and luminous connected particles representing cellular signaling" />
              <div className="science-card">
                <span className="card-kicker">The ASEA difference</span>
                <strong>Complex science.<br />Simple daily ritual.</strong>
                <span className="card-line" />
                <span className="card-caption">Made to fit your life, not complicate it.</span>
              </div>
            </div>
          </div>
        </section>

        <section id="foundation" className="foundation-section">
          <div className="foundation-background" aria-hidden="true"><img src={assets.water} alt="" /></div>
          <div className="content-wrap foundation-grid">
            <div className="foundation-copy">
              <Eyebrow light>The foundation / 02</Eyebrow>
              <h2>Start where it all <em>starts.</em></h2>
              <p>
                ASEA® Redox Cell Signaling Supplement is the cornerstone of the complete ASEA ecosystem: a simple daily ritual made to support cellular communication, energy, resilience, and your whole-body wellness journey.
              </p>
              <a className="button button--light" href="#ecosystem">
                Discover ASEA Redox <ArrowRight size={18} />
              </a>
            </div>
            <div className="foundation-product">
              <div className="foundation-orbit foundation-orbit--a" />
              <div className="foundation-orbit foundation-orbit--b" />
              <img src={assets.redoxFocus} alt="ASEA Redox Cell Signaling Supplement" />
              <p className="product-caption">A daily signal for the system that powers every other system.</p>
            </div>
          </div>
        </section>

        <section id="ecosystem" className="ecosystem-section section-pad">
          <div className="section-current section-current--ecosystem" aria-hidden="true" />
          <div className="content-wrap">
            <div className="section-heading section-heading--split">
              <div>
                <Eyebrow>The ecosystem / 03</Eyebrow>
                <h2>One science.<br /><em>Everyday</em> possibilities.</h2>
              </div>
              <p>Each product has a distinct place in your routine. Together, they form an elevated, non-drug approach to energy, comfort, skin vitality, performance, and long-term wellness.</p>
            </div>

            <div className="product-editorial-grid">
              <article className="product-tile product-tile--redox">
                <div className="tile-copy">
                  <span className="product-index">01 / FOUNDATION</span>
                  <h3>ASEA<sup>®</sup><br />Redox</h3>
                  <p>Daily cellular communication support for your whole-body wellness foundation.</p>
                  <a href="#foundation">Explore the foundation <MoveUpRight size={16} /></a>
                </div>
                <div className="tile-image"><img src={assets.redox} alt="ASEA Redox product flyer" /></div>
              </article>

              <article className="product-tile product-tile--gold">
                <div className="tile-copy">
                  <span className="product-index">02 / RECOVER</span>
                  <h3>REDOX<span>Gold</span><sup>™</sup></h3>
                  <p>A fast-absorbing massage + soothing gel for targeted comfort that keeps you moving.</p>
                  <a href="#recovery">Meet REDOXGold <MoveUpRight size={16} /></a>
                </div>
                <div className="tile-image"><img src={assets.gold} alt="REDOXGold Massage and Soothing Gel" /></div>
              </article>

              <article className="product-tile product-tile--renu">
                <div className="tile-copy">
                  <span className="product-index">03 / RENEW</span>
                  <h3>RENU<span>28</span><sup>®</sup></h3>
                  <p>A revitalizing redox gel designed to support smoother, hydrated, healthy-looking skin.</p>
                  <a href="#skin">Discover RENU28 <MoveUpRight size={16} /></a>
                </div>
                <div className="tile-image"><img src={assets.renu28Cutout} alt="RENU28 Revitalizing Redox Gel" /></div>
              </article>
            </div>
          </div>
        </section>

        <section id="recovery" className="recovery-section">
          <div className="recovery-image"><img src={assets.goldStillLife} alt="Premium gold recovery still life" /></div>
          <div className="recovery-content">
            <Eyebrow>Targeted relief / 04</Eyebrow>
            <h2>Feel the difference.<br /><em>Keep moving.</em></h2>
            <p>
              REDOXGold™ combines patented redox technology with elemental gold in a quick-absorbing gel designed to soothe tired, overworked areas — whenever life asks more from your body.
            </p>
            <ul className="benefit-list">
              <li><span>01</span> Targeted comfort without the burn, sting, or sticky finish.</li>
              <li><span>02</span> An active lifestyle essential — before, after, or whenever you need it.</li>
              <li><span>03</span> A premium ritual for recovery, freedom, and forward motion.</li>
            </ul>
            <div className="recovery-product-shot"><img src={assets.goldTube} alt="REDOXGold Massage and Soothing Gel tube" /></div>
            <img className="recovery-proof" src={assets.recoveryProof} alt="REDOXGold and RENU28 targeted care comparison" />
          </div>
        </section>

        <section id="skin" className="skin-section section-pad">
          <div className="content-wrap skin-grid">
            <div className="skin-copy">
              <Eyebrow>Skin vitality / 05</Eyebrow>
              <h2>Skin care<br />with a <em>signal.</em></h2>
              <p className="section-intro">
                The RENU collection transforms everyday skin care into a science-forward renewal ritual — designed to support your skin’s natural processes and reveal a healthy-looking glow.
              </p>
              <div className="skin-product-lines">
                <div>
                  <span>RENU28<sup>®</sup></span>
                  <p>Revitalizing Redox Gel — a versatile, lightweight daily essential for hydrated, smoother-looking skin.</p>
                </div>
                <div>
                  <span>RENUAdvanced<sup>®</sup></span>
                  <p>A complete skincare ritual with a Foaming Cleanser, Balancing Toner, Glow Serum, and Hydrating Cream.</p>
                </div>
              </div>
              <a className="text-link" href="#performance">Explore your ritual <ChevronRight size={17} /></a>
            </div>
            <div className="skin-visual">
              <div className="skin-photo"><img src={assets.skin} alt="Editorial peach skincare texture and glass droplet" /></div>
              <div className="skin-pot"><img src={assets.renuAdvanced} alt="RENUAdvanced Hydrating Cream" /></div>
              <span className="skin-note">Powered by<br />redox</span>
            </div>
          </div>
        </section>

        <section id="performance" className="performance-section">
          <div className="section-current section-current--performance" aria-hidden="true" />
          <div className="content-wrap">
            <div className="performance-heading">
              <Eyebrow light>Daily performance / 06</Eyebrow>
              <div>
                <h2>Move. Think.<br /><em>Feel. Shine.</em></h2>
                <p>Four targeted botanical beverage blends. One smarter way to meet the moment.</p>
              </div>
              <img className="radiance-pack" src={assets.radianceProduct} alt="ASEA Performance Radiance plant-based collagen support" />
            </div>
            <div className="performance-grid">
              {performance.map((item) => (
                <article className={`performance-card performance-card--${item.tone}`} key={item.name}>
                  <span className="performance-dot" />
                  <p>{item.line}</p>
                  <h3>{item.name}</h3>
                  <span className="performance-rule" />
                  <small>{item.note}</small>
                  <img className="performance-pack" src={item.productImage} alt={`ASEA Performance ${item.name}`} />
                  <ArrowRight className="performance-arrow" size={20} />
                </article>
              ))}
            </div>
            <p className="performance-footnote">Mix with 8–12 ounces of water. Create the combination that powers your day.</p>
          </div>
        </section>

        <section id="via" className="via-section section-pad">
          <div className="section-current section-current--via" aria-hidden="true" />
          <div className="content-wrap via-grid">
            <div className="via-heading">
              <Eyebrow>Foundational nutrition / 07</Eyebrow>
              <h2>Give your cells<br />the <em>building blocks.</em></h2>
              <p>The ASEA VIA™ line brings together thoughtfully selected nutrients to complement the cellular foundation created by ASEA Redox.</p>
              <div className="via-product-shot"><img src={assets.biome} alt="ASEA VIA Biome probiotic and prebiotic supplement" /></div>
            </div>
            <div className="via-list">
              {via.map(([name, description, index]) => (
                <article className="via-item" key={name}>
                  <span className="via-index">{index}</span>
                  <div><h3>{name}</h3><p>{description}</p></div>
                  <MoveUpRight size={19} />
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="closing-section">
          <div className="content-wrap closing-content">
            <SignalMark inverse />
            <Eyebrow light>Make it yours</Eyebrow>
            <h2>What happens when<br />your cells are <em>ready?</em></h2>
            <p>Discover the complete ASEA ecosystem and build a routine that works as hard as you do.</p>
            <div className="hero-actions">
              <a className="button button--signal" href="/quiz">Take the Cellular Signal Check <ArrowRight size={18} /></a>
              <a className="text-link text-link--light" href="#foundation">Begin with the foundation <ChevronRight size={17} /></a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="content-wrap footer-top">
          <div className="footer-brand-stack">
            <a className="asea-brand asea-brand--footer" href="#top">
              <SignalMark inverse />
              <span><strong>ASEA</strong><small>Cellular wellness</small></span>
            </a>
            <span className="nav-brand-separator" aria-hidden="true" />
            <a className="brand brand--official brand--footer" href="#top">
              <img className="brand-logo" src={assets.brandLogo} alt="Beyond Nutrition with Julie Hansen" />
            </a>
          </div>
          <p>Cellular wellness, made personal.</p>
          <a className="footer-back" href="#top">Back to top <ArrowRight size={15} /></a>
        </div>
        <div className="content-wrap footer-bottom">
          <p>© {new Date().getFullYear()} Beyond Nutrition with Julie Hansen. Independent ASEA Brand Partner.</p>
          <p>These statements have not been evaluated by the FDA. ASEA products are not intended to diagnose, treat, cure, or prevent any disease.</p>
        </div>
      </footer>
    </div>
  );
}
