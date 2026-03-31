import { useEffect, useRef, useState } from "react";
import heroLoop from "./components/assets/Black_futuristic_structure_202603311638.mp4";
import systemVideo from "./components/assets/part2.mp4";

const services = [
  "AI Web Design",
  "Brand Sites",
  "Landing Pages",
  "Fast Delivery",
];

const labOrbs = [
  { className: "orb-large", label: "01" },
  { className: "orb-tall", label: "02" },
  { className: "orb-mid", label: "03" },
  { className: "orb-small", label: "04" },
];
const footerGroups = [
  {
    title: "Services",
    links: ["AI Web Design", "Landing Pages", "Brand Refresh", "Frontend Build"],
  },
  {
    title: "Company",
    links: ["About new ERA", "Process", "Case Study Style", "Contact"],
  },
  {
    title: "Resources",
    links: ["Design Notes", "Launch Checklist", "Creative Direction", "Support"],
  },
  {
    title: "Use Cases",
    links: ["Startups", "Personal Brands", "Studios", "Product Launches"],
  },
  {
    title: "Social",
    links: ["Instagram", "LinkedIn", "X / Twitter", "Dribbble"],
  },
  {
    title: "Legal",
    links: ["Terms", "Privacy", "Cookies", "Licenses"],
  },
];

const aboutHeadline = "We build with AI and finish with intent.";

function getLetterStyle(index, total, progress) {
  const start = (index / Math.max(total - 1, 1)) * 0.72;
  const localProgress = Math.max(
    0,
    Math.min(1, (progress - start) / 0.28)
  );

  return {
    opacity: 0.08 + localProgress * 0.92,
    transform: `translate3d(0, ${(1 - localProgress) * 26}px, 0)`,
    filter: `blur(${(1 - localProgress) * 8}px)`,
  };
}

export default function App() {
  const aboutRef = useRef(null);
  const [aboutProgress, setAboutProgress] = useState(0);
  const [videoOpacity, setVideoOpacity] = useState(0.72);

  useEffect(() => {
    let frameId = 0;

    const updateScrollMotion = () => {
      frameId = 0;

      if (!aboutRef.current) {
        return;
      }

      const rect = aboutRef.current.getBoundingClientRect();
      const viewportHeight = window.innerHeight || 1;
      const nextProgress = Math.max(
        0,
        Math.min(1, (viewportHeight * 0.88 - rect.top) / (viewportHeight * 0.72))
      );
      const nextOpacity = 0.72 - nextProgress * 0.62;

      setAboutProgress((current) =>
        Math.abs(current - nextProgress) > 0.008 ? nextProgress : current
      );
      setVideoOpacity((current) =>
        Math.abs(current - nextOpacity) > 0.008 ? nextOpacity : current
      );
    };

    const requestUpdate = () => {
      if (!frameId) {
        frameId = window.requestAnimationFrame(updateScrollMotion);
      }
    };

    requestUpdate();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);

    return () => {
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
      if (frameId) {
        window.cancelAnimationFrame(frameId);
      }
    };
  }, []);

  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="brand" href="#top">
          <span className="brand-mark" aria-hidden="true"></span>
          <span>new ERA</span>
        </a>

        <nav className="site-nav" aria-label="Primary navigation">
          <a href="#top">Home</a>
          <a href="#services">Services</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>

        <a className="header-cta" href="#contact">
          Book a call
        </a>
      </header>

      <main>
        <section
          className="story-sequence"
          style={{ "--story-video-opacity": videoOpacity }}
        >
          <div className="story-video-stick" aria-hidden="true">
            <video autoPlay loop muted playsInline preload="auto">
              <source src={heroLoop} type="video/mp4" />
            </video>
          </div>

          <div className="story-content">
            <section className="hero-section" id="top">
              <div className="hero-frame">
                <div className="hero-topbar">
                  <p className="eyebrow">AI web design agency</p>
                  <div className="hero-status">
                    <span className="hero-status-dot" aria-hidden="true"></span>
                    <span>Loop-driven launch visuals</span>
                  </div>
                </div>

                <div className="hero-layout">
                  <div className="hero-main">
                    <p className="hero-kicker">
                      Future-facing websites built with AI
                    </p>
                    <h1>NEW ERA</h1>
                    <p className="hero-description">
                      We design and build cinematic brand websites that use AI
                      for speed, direction, and sharper execution without losing
                      human taste.
                    </p>

                    <div className="hero-actions">
                      <a className="primary-link" href="#about">
                        Explore the agency
                      </a>
                      <a className="secondary-link" href="#contact">
                        Start your website
                      </a>
                    </div>
                  </div>

                  <aside className="hero-panel">
                    <p className="hero-panel-label">What we do</p>
                    <p>
                      Brand websites, landing pages, and launch-ready digital
                      experiences shaped around motion, structure, and
                      conversion.
                    </p>
                    <div className="hero-panel-divider"></div>
                    <p className="hero-panel-label">Why it works</p>
                    <strong>
                      Fast systems. Clear storytelling. Strong first impression.
                    </strong>
                  </aside>
                </div>

                <div className="hero-bottom" id="services">
                  <div className="service-row">
                    {services.map((service) => (
                      <span key={service}>{service}</span>
                    ))}
                  </div>
                  <p className="hero-footnote">
                    AI-first process. Human-refined final output.
                  </p>
                </div>
              </div>
            </section>

            <section className="about-section" id="about" ref={aboutRef}>
              <div
                className="about-card"
                style={{ "--about-progress": aboutProgress }}
              >
                <span className="about-kicker">About Us</span>
                <h2 className="about-title" aria-label={aboutHeadline}>
                  {aboutHeadline.split("").map((letter, index, array) => (
                    <span
                      key={`${letter}-${index}`}
                      className={
                        letter === " " ? "about-title-char is-space" : "about-title-char"
                      }
                      style={getLetterStyle(index, array.length, aboutProgress)}
                    >
                      {letter === " " ? "\u00A0" : letter}
                    </span>
                  ))}
                </h2>
                <p>
                  new ERA builds websites that feel current, intentional, and
                  ready to scale. We use AI to speed up exploration, copy
                  direction, layout thinking, and production workflows, then
                  shape every final decision with a designer&apos;s eye. The
                  result is a cleaner process, a faster launch, and a website
                  that still feels distinctive.
                </p>
              </div>
            </section>
          </div>
        </section>

        <section className="systems-section" id="systems">
          <div className="systems-badge">AI-native design systems</div>

          <div className="systems-layout">
            <div className="systems-visual-column">
              <h2 className="systems-heading">
                Discover our intelligent design ecosystem
              </h2>

              <div className="systems-frame" aria-hidden="true">
                <video 
                  autoPlay 
                  loop 
                  muted 
                  playsInline 
                  style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: 'inherit' }}
                >
                  <source src={systemVideo} type="video/mp4" />
                </video>
              </div>
            </div>

            <div className="systems-copy">
              <p className="systems-label">Creative infrastructure</p>
              <h3>Built to scale fast without looking generic.</h3>
              <p className="systems-description">
                new ERA creates AI-assisted website systems for founders,
                agencies, and modern businesses that need more than a pretty
                homepage. We combine fast concept generation, sharp visual
                direction, flexible sections, and conversion-focused frontend
                thinking so your website can launch quickly and evolve without
                losing its identity.
              </p>

              <div className="systems-points">
                <span>Strategy-first layouts</span>
                <span>Reusable content blocks</span>
                <span>Editorial brand presence</span>
              </div>

              <a className="secondary-link" href="#contact">
                See how we build
              </a>
            </div>
          </div>
        </section>

        <section className="editorial-section" id="journal">
          <div className="editorial-grid">
            <article className="editorial-card editorial-card-top">
              <div className="editorial-mini-stack" aria-hidden="true">
                <span></span>
                <span></span>
              </div>
              <h3>Prompt-led concepts</h3>
              <p>
                Rapid visual exploration for brands that need strong directions
                before development begins.
              </p>
            </article>

            <div className="editorial-main">
              <h2>
                AI website
                <br />
                design for
                <br />
                modern brands
              </h2>

              <a className="primary-link editorial-cta" href="#contact">
                Start a project
              </a>
            </div>

            <aside className="editorial-stat">
              <p className="editorial-stat-label">Trusted by fast-moving teams</p>
              <strong>12 day</strong>
              <span>average concept-to-launch sprint for focused marketing sites</span>
            </aside>

            <div className="editorial-visual" aria-hidden="true">
              {labOrbs.map((orb) => (
                <div key={orb.label} className={`editorial-orb ${orb.className}`}>
                  <span></span>
                  <small>{orb.label}</small>
                </div>
              ))}
            </div>

            <article className="editorial-card editorial-card-bottom">
              <h3>Human taste, AI speed</h3>
              <p>
                We use AI to accelerate structure, copy, and visual direction,
                then refine every decision so the result still feels authored.
              </p>
              <a href="#about">Read our approach</a>
            </article>
          </div>
        </section>
      </main>

      <footer className="site-footer" id="contact">
        <div className="footer-top">
          <a className="brand" href="#top">
            <span className="brand-mark" aria-hidden="true"></span>
            <span>new ERA</span>
          </a>

          <div className="footer-status">
            <span className="footer-status-dot" aria-hidden="true"></span>
            <span>Available for selected projects</span>
          </div>
        </div>

        <div className="footer-grid">
          {footerGroups.map((group) => (
            <div key={group.title} className="footer-column">
              <h3>{group.title}</h3>
              <ul>
                {group.links.map((link) => (
                  <li key={link}>
                    <a href="#contact">{link}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="footer-bottom">
          <p>© 2026 new ERA. AI web design agency. All rights reserved.</p>

          <div className="footer-icons" aria-label="Social links">
            <a href="#contact" aria-label="Instagram">
              IG
            </a>
            <a href="#contact" aria-label="LinkedIn">
              IN
            </a>
            <a href="#contact" aria-label="X">
              X
            </a>
            <a href="#contact" aria-label="Dribbble">
              DB
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
