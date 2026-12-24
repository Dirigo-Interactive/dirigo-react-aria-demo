import {
  Breadcrumb,
  Breadcrumbs,
  Button,
  Link,
  Menu,
  MenuItem,
  MenuTrigger,
  Popover,
} from "react-aria-components";
import DemoBar from "../DemoBar.jsx";

/* Shared parts of the Idea B website: header, footer, page hero and closing call to action.
   Pages this demo builds link to each other. Pages it doesn't build link to the live site. */

export const LIVE = "https://dirigointeractive.com";
export const SCHEDULE_15 = `${LIVE}/schedule-intro`;
export const EMAIL = "hello@dirigointeractive.com";
export const LINKEDIN = "https://www.linkedin.com/company/dirigo-interactive";

export const PAGES = {
  home: "./website.html",
  services: "./services.html",
  assessment: "./needs-assessment.html",
  planning: "./strategic-planning.html",
  blog: "./blog.html",
  contact: "./contact.html",
  about: "./website.html#about",
};

const NAV = [
  ["services", PAGES.services, "Services"],
  ["about", PAGES.about, "About"],
  ["speaking", `${LIVE}/speaking-and-events/`, "Speaking and Events"],
  ["blog", PAGES.blog, "Blog"],
];

export function Arrow() {
  return <span aria-hidden="true">→</span>;
}

export function Icon({ children, size = 22 }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      {children}
    </svg>
  );
}

export function Eyebrow({ children, onDark }) {
  return <p className={onDark ? "site-eyebrow site-eyebrow-dark" : "site-eyebrow"}>{children}</p>;
}

export function SiteHeader({ current }) {
  return (
    <>
      <a className="di-skip-link" href="#main">Skip to main content</a>
      <DemoBar current="website" />
      <header className="site-header">
        <div className="site-wrap site-header-row">
          <Link href={PAGES.home} className="site-logo" aria-current={current === "home" ? "page" : undefined}>
            <span className="site-logo-mark" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M3 9c3-2 6 2 9 0s6-2 9 0M3 15c3-2 6 2 9 0s6-2 9 0" /></svg>
            </span>
            Dirigo <span className="site-logo-light">Interactive</span>
          </Link>

          <nav aria-label="Main" className="site-nav">
            <ul>
              {NAV.map(([id, href, label]) => (
                <li key={id}>
                  <Link href={href} className="site-nav-link" aria-current={current === id ? "page" : undefined}>{label}</Link>
                </li>
              ))}
              <li>
                <Link href={PAGES.contact} className="site-btn site-btn-sm" data-variant="gold" aria-current={current === "contact" ? "page" : undefined}>Contact Us</Link>
              </li>
            </ul>
          </nav>

          {/* Narrow screens: the same links in a menu button */}
          <div className="site-nav-compact">
            <MenuTrigger>
              <Button aria-label="Main menu">
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
                Menu
              </Button>
              <Popover placement="bottom end">
                <Menu>
                  {NAV.map(([id, href, label]) => <MenuItem key={id} href={href}>{label}</MenuItem>)}
                  <MenuItem href={PAGES.contact}>Contact Us</MenuItem>
                </Menu>
              </Popover>
            </MenuTrigger>
          </div>
        </div>
      </header>
    </>
  );
}

/* Hero for inner pages: breadcrumbs, eyebrow, H1 and lead. */
export function PageHero({ crumb, eyebrow, title, lead, children }) {
  return (
    <section className="site-hero site-pagehero" aria-labelledby="page-h">
      <div className="site-wrap site-pagehero-inner">
        <Breadcrumbs>
          <Breadcrumb><Link href={PAGES.home}>Home</Link></Breadcrumb>
          <Breadcrumb><Link aria-current="page">{crumb}</Link></Breadcrumb>
        </Breadcrumbs>
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 id="page-h">{title}</h1>
        {lead && <p className="site-lead">{lead}</p>}
        {children}
      </div>
      <svg className="site-wave" aria-hidden="true" viewBox="0 0 1280 70" preserveAspectRatio="none"><path d="M0 40 C 220 70, 420 0, 640 30 S 1060 70, 1280 20 L1280 70 L0 70 Z" /></svg>
    </section>
  );
}

export function CtaBand({ withWrite = true }) {
  return (
    <section className="site-band site-band-blue" aria-labelledby="cta-h">
      <div className="site-wrap site-section site-center">
        <h2 id="cta-h">Let's figure out where you stand</h2>
        <p className="site-section-lead">A 15-minute conversation about your likely deadline, a sensible first step, and what accessibility work looks like for your organization.</p>
        <div className="site-actions site-actions-center">
          <Link href={SCHEDULE_15} className="site-btn site-btn-lg" data-variant="gold">Schedule a 15-minute conversation <Arrow /></Link>
          {withWrite && <Link href={`${PAGES.contact}#write`} className="site-btn site-btn-lg" data-variant="white">Write to us</Link>}
        </div>
        <p className="site-fineprint">No obligation · Accessibility practitioners</p>
      </div>
    </section>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-wrap site-footer-grid">
        <div>
          <p className="site-footer-name">Dirigo Interactive</p>
          <p>Disability-owned digital accessibility for the public sector, from Cumberland, Maine.</p>
          <p className="site-footer-contact"><Link href={`mailto:${EMAIL}`}>{EMAIL}</Link></p>
        </div>
        <nav aria-labelledby="f-services">
          <h2 id="f-services">Services</h2>
          <ul>
            <li><Link href={PAGES.services}>All services</Link></li>
            <li><Link href={`${LIVE}/municipalities/`}>For Municipalities</Link></li>
            <li><Link href={`${LIVE}/schools-libraries/`}>For Schools and Libraries</Link></li>
            <li><Link href={`${LIVE}/public-agencies-nonprofits-vendors/`}>For Agencies, Nonprofits, and Vendors</Link></li>
            <li><Link href={`${LIVE}/regional-partnerships/`}>Regional Partnerships</Link></li>
          </ul>
        </nav>
        <nav aria-labelledby="f-company">
          <h2 id="f-company">Company</h2>
          <ul>
            <li><Link href={PAGES.about}>About</Link></li>
            <li><Link href={`${LIVE}/speaking-and-events/`}>Speaking and Events</Link></li>
            <li><Link href={PAGES.blog}>Blog</Link></li>
            <li><Link href={PAGES.contact}>Contact Us</Link></li>
            <li><Link href={LINKEDIN}>LinkedIn</Link></li>
          </ul>
        </nav>
      </div>
      <div className="site-wrap site-footer-base">
        <p>2026 Dirigo Interactive LLC, All Rights Reserved</p>
        <p className="site-footer-legal">
          <Link href={`${LIVE}/accessibility-statement/`}>Accessibility Statement</Link>
          <Link href={`${LIVE}/privacy-policy/`}>Privacy Policy</Link>
        </p>
      </div>
    </footer>
  );
}
