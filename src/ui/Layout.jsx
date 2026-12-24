import { useId } from "react";
import { Link } from "react-aria-components";

/* Page-level building blocks: sections, headings, heroes and calls to action.
   Styles are in dirigo-tokens/css/content.css. */

/* Icons are decorative: always pair them with text. */
const ICONS = {
  search: <><circle cx="11" cy="11" r="7" /><path d="M20 20l-4-4" /></>,
  check: <path d="M5 12l5 5 9-10" />,
  globe: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" /></>,
  testing: <><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" /><path d="M9 14l2 2 4-4" /></>,
  people: <><circle cx="9" cy="8" r="3.2" /><path d="M3 20c0-3.6 2.6-6 6-6s6 2.4 6 6" /><path d="M16 5.2a3 3 0 0 1 0 5.6M18 14.6c1.9.9 3 2.8 3 5.4" /></>,
  gauge: <><path d="M4 18a9 9 0 1 1 16 0" /><path d="M12 14l4-5" /></>,
  roadmap: <><path d="M4 19V5M4 19h16" /><path d="M8 15l4-4 3 3 5-6" /></>,
  layers: <><path d="M12 3l9 5-9 5-9-5z" /><path d="M3 13l9 5 9-5" /></>,
  tools: <><rect x="3" y="4" width="18" height="12" rx="2" /><path d="M8 20h8M12 16v4" /></>,
  cost: <><circle cx="12" cy="12" r="9" /><path d="M15 9c-.6-1-1.7-1.5-3-1.5-1.7 0-3 .8-3 2.2 0 3 6 1.5 6 4.5 0 1.5-1.3 2.3-3 2.3-1.4 0-2.6-.6-3.2-1.7M12 6v12" /></>,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3.5 2" /></>,
  shield: <><path d="M12 3l8 4v5c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V7z" /><path d="M9 12l2 2 4-4" /></>,
  star: <path d="M12 3l2.7 5.7 6.3.8-4.6 4.3 1.2 6.2-5.6-3-5.6 3 1.2-6.2L3 9.5l6.3-.8z" />,
};

export function Icon({ name, size = 22 }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      {ICONS[name]}
    </svg>
  );
}

export function IconTile({ name, tone = "info" }) {
  return <span className="di-icon-tile" data-tone={tone}><Icon name={name} /></span>;
}

/* A React Aria Link that looks like a button. Use it to go somewhere; use Button to do
   something. Variants: gold (one per section), outline, white (on brand surfaces). */
export function ButtonLink({ variant = "gold", size, arrow, children, ...props }) {
  return (
    <Link {...props} className="di-btn" data-variant={variant} data-size={size}>
      {children}
      {arrow && <span aria-hidden="true">→</span>}
    </Link>
  );
}

export function Actions({ children, align }) {
  return <div className="di-actions" data-align={align}>{children}</div>;
}

/* Full-width page section, named by its own heading.
   surface: canvas (default), subtle, tint, brand (navy) or blue. Everything inside a brand
   or blue section switches to on-dark colors by itself.
   layout="aside" puts the heading beside the content on wide screens. */
export function Section({ id, surface = "canvas", align, layout, width, eyebrow, title, lead, level = 2, children }) {
  const auto = useId();
  const headingId = `${id || auto}-h`;
  const H = `h${level}`;
  return (
    <section id={id} className="di-section" data-surface={surface} data-align={align} data-layout={layout} aria-labelledby={headingId}>
      <div className="di-container" data-width={width}>
        <div className="di-section-head">
          {eyebrow && <p className="di-eyebrow">{eyebrow}</p>}
          <H id={headingId} className="di-section-title">{title}</H>
          {lead && <p className="di-section-lead">{lead}</p>}
        </div>
        {children}
      </div>
    </section>
  );
}

/* Running text. Limits line length and spaces paragraphs. */
export function Prose({ children }) {
  return <div className="di-prose">{children}</div>;
}

/* Two columns that stack when either gets too narrow. */
export function Split({ children, align = "start" }) {
  return <div className="di-split" data-align={align}>{children}</div>;
}

/* Service page hero: breadcrumbs, H1, lead, one call to action and a picture.
   image: { src, alt, width, height, framed }. Set framed for photos; leave it off for
   illustrations with a transparent background. */
export function Hero({ breadcrumbs, eyebrow, title, lead, actions, image, level = 1, wave = true }) {
  const id = useId();
  const H = `h${level}`;
  return (
    <section className="di-hero" data-wave={wave || undefined} aria-labelledby={id}>
      <div className="di-container">
        {breadcrumbs}
        <div className="di-hero-row">
          <div className="di-hero-copy">
            {eyebrow && <p className="di-eyebrow">{eyebrow}</p>}
            <H id={id} className="di-hero-title">{title}</H>
            {lead && <p className="di-hero-lead">{lead}</p>}
            {actions && <Actions>{actions}</Actions>}
          </div>
          {image && <img className="di-hero-image" data-framed={image.framed || undefined} src={image.src} alt={image.alt} width={image.width} height={image.height} />}
        </div>
      </div>
      {wave && <svg className="di-hero-wave" aria-hidden="true" viewBox="0 0 1280 70" preserveAspectRatio="none"><path d="M0 40 C 220 70, 420 0, 640 30 S 1060 70, 1280 20 L1280 70 L0 70 Z" /></svg>}
    </section>
  );
}

/* Closing call to action. Each page brings its own words. */
export function CtaSection({ eyebrow, title, lead, note, children, level = 2 }) {
  return (
    <Section surface="blue" align="center" eyebrow={eyebrow} title={title} lead={lead} level={level}>
      <Actions align="center">{children}</Actions>
      {note && <p className="di-cta-note">{note}</p>}
    </Section>
  );
}

/* Jump links for pages with more than about five sections. */
export function OnThisPage({ items, label = "On this page" }) {
  const id = useId();
  return (
    <nav className="di-onpage" aria-labelledby={id}>
      <div className="di-container di-onpage-row">
        <p id={id} className="di-onpage-label">{label}</p>
        <ul>
          {items.map(([href, text]) => <li key={href}><Link href={href}>{text}</Link></li>)}
        </ul>
      </div>
    </nav>
  );
}
