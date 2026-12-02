import { Link } from "react-aria-components";
import { Arrow, CtaBand, Eyebrow, Icon, LIVE, PAGES, SCHEDULE_15, SiteFooter, SiteHeader } from "./site/Chrome.jsx";

/* Idea B ("Lighthouse") home page from the design canvas, rebuilt with React Aria
   Components and dirigo-tokens. Copy matches the approved mockup. */

export default function Website() {
  return (
    <div className="site">
      <SiteHeader current="home" />

      <main id="main">
        {/* Hero */}
        <section className="site-hero" aria-labelledby="hero-h">
          <div className="site-wrap site-hero-row">
            <div className="site-hero-copy">
              <Eyebrow>Cumberland, Maine · Serving the public sector nationwide</Eyebrow>
              <h1 id="hero-h">Digital accessibility for the public sector and <span className="site-accent">the people it serves</span></h1>
              <p className="site-lead">We help municipalities, schools, libraries, and the agencies, NGOs, and vendors who serve them find their accessibility risk, fix what matters, and build the capacity to maintain it.</p>
              <div className="site-actions">
                <Link href={SCHEDULE_15} className="site-btn site-btn-lg" data-variant="gold">Schedule a 15-minute conversation <Arrow /></Link>
                <Link href={PAGES.services} className="site-btn site-btn-lg" data-variant="outline">Our services</Link>
              </div>
              <p className="site-trusted-label">Trusted by public organizations, including</p>
              <ul className="site-trusted">
                <li>City of Portland</li>
                <li>Greater Portland Council of Governments</li>
              </ul>
            </div>

            <aside className="site-facts-card" aria-label="ADA Title II at a glance">
              <div className="site-fact site-fact-success">
                <div>
                  <span>ADA Title II standard</span>
                  <strong>WCAG 2.1 AA</strong>
                </div>
                <span className="site-fact-check" aria-hidden="true">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12l5 5 9-10" /></svg>
                </span>
              </div>
              <div className="site-fact-pair">
                <div className="site-fact site-fact-info"><strong>April 26, 2027</strong><span>Population 50,000 or more</span></div>
                <div className="site-fact site-fact-info"><strong>April 26, 2028</strong><span>Smaller entities and special districts</span></div>
              </div>
              <div className="site-fact site-fact-warning">
                <span className="site-fact-q" aria-hidden="true">?</span>
                <div>
                  <strong>Not sure which applies to you?</strong>
                  <span>We'll tell you in a <Link href={SCHEDULE_15}>15-minute call</Link>.</span>
                </div>
              </div>
            </aside>
          </div>
          <svg className="site-wave" aria-hidden="true" viewBox="0 0 1280 70" preserveAspectRatio="none"><path d="M0 40 C 220 70, 420 0, 640 30 S 1060 70, 1280 20 L1280 70 L0 70 Z" /></svg>
        </section>

        {/* Services */}
        <section id="services" className="site-wrap site-section site-center" aria-labelledby="services-h">
          <Eyebrow>What we do</Eyebrow>
          <h2 id="services-h">Find your risk, fix what matters, <span className="site-accent">build the practice</span></h2>
          <p className="site-section-lead">Done by practitioners, not automated scans. We test with assistive technology and won't recommend work you don't need.</p>
          <ul className="site-cards">
            <li className="site-card">
              <span className="site-card-icon" data-tone="info"><Icon><circle cx="11" cy="11" r="7" /><path d="M20 20l-4-4" /></Icon></span>
              <h3>Needs assessments</h3>
              <p>A review across public-facing and internal systems, rated by public visibility, user impact, and enforcement patterns.</p>
            </li>
            <li className="site-card">
              <span className="site-card-icon" data-tone="success"><Icon><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" /><path d="M9 14l2 2 4-4" /></Icon></span>
              <h3>Audits and remediation</h3>
              <p>WCAG 2.1 and 2.2 AA audits, document remediation, and inclusive design, by practitioners who stand behind the findings.</p>
            </li>
            <li className="site-card">
              <span className="site-card-icon" data-tone="warning"><Icon><path d="M22 10L12 5 2 10l10 5 10-5z" /><path d="M6 12v5c3 2 9 2 12 0v-5" /></Icon></span>
              <h3>Training and program support</h3>
              <p>So your team can keep the work up. Accessibility is a practice you maintain, not a project to finish.</p>
            </li>
          </ul>
          <p className="site-more"><Link href={PAGES.services}>All services, and where most organizations start</Link></p>
        </section>

        {/* Facts band */}
        <section className="site-band site-band-navy" aria-labelledby="why-h">
          <div className="site-wrap site-section site-center">
            <Eyebrow onDark>Why it matters now</Eyebrow>
            <h2 id="why-h">ADA Title II puts a date on <span className="site-gold">digital accessibility</span></h2>
            <ul className="site-stats">
              <li><strong>2027</strong><span>Deadline for entities serving 50,000 or more people</span></li>
              <li><strong>2028</strong><span>Deadline for smaller entities and special districts</span></li>
              <li><strong>2.1 AA</strong><span>The WCAG level websites, documents, and digital services must meet</span></li>
              <li><strong>20+</strong><span>Years of accessibility experience between our founders</span></li>
            </ul>
          </div>
        </section>

        {/* About */}
        <section id="about" className="site-subtle" aria-labelledby="about-h">
          <div className="site-wrap site-section site-about">
            <div className="site-about-media">
              <div className="site-photo">[Photo: Maine coastline or Portland waterfront]</div>
              <div className="site-photo-tag"><strong>Cumberland, Maine</strong><span>Serving public entities nationwide</span></div>
            </div>
            <div className="site-about-copy">
              <Eyebrow>About us</Eyebrow>
              <h2 id="about-h">Rooted in Maine, <span className="site-accent">working with you directly</span></h2>
              <p>You work directly with the two founders, Daniel Filson and Jason Day, with more than 20 years of accessibility experience between them.</p>
              <p>We're disability-owned and test with assistive technology. The deadline prompts most calls, but the lasting goal is that people with disabilities can use what you publish.</p>
              <ul className="site-badges">
                <li><span className="site-card-icon site-card-icon-sm" data-tone="warning"><Icon><circle cx="12" cy="4.5" r="1.8" /><path d="M6 8.5l6 1.5 6-1.5M12 10v4.5l-3 5.5M12 14.5l3 5.5" /></Icon></span>Disability-owned</li>
                <li><span className="site-card-icon site-card-icon-sm" data-tone="info"><Icon><path d="M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11z" /><circle cx="12" cy="10" r="2.5" /></Icon></span>Preferred partner, Maine Municipal Association</li>
              </ul>
              <Link href={`${LIVE}/about/`} className="site-btn" data-variant="gold">About Dirigo <Arrow /></Link>
            </div>
          </div>
        </section>

        {/* Client stories */}
        <section className="site-wrap site-section site-center" aria-labelledby="stories-h">
          <Eyebrow>Client stories</Eyebrow>
          <h2 id="stories-h">Trusted across <span className="site-accent">the public sector</span></h2>
          <div className="site-quotes">
            <figure className="site-quote">
              <blockquote>A practical, hands-on partner in helping Portland build a real digital accessibility program.</blockquote>
              <figcaption><strong>Jessica Grondin</strong><span>Director of Communications and Digital Services, City of Portland</span></figcaption>
            </figure>
            <figure className="site-quote">
              <blockquote>A regional approach to digital accessibility that none of us could have tackled alone.</blockquote>
              <figcaption><strong>Tom Bell</strong><span>Communications Director, Greater Portland Council of Governments</span></figcaption>
            </figure>
          </div>
        </section>

        <CtaBand />
      </main>

      <SiteFooter />
    </div>
  );
}
