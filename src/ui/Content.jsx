import { useState } from "react";
import { Button, Disclosure, DisclosureGroup, DisclosurePanel, Heading } from "react-aria-components";
import { Icon, IconTile } from "./Layout.jsx";

/* Patterns for the kinds of content on Dirigo service pages. Styles are in dirigo-tokens/css/content.css. */

/* Short facts a reader scans for first: timeline, standard, effort. */
export function KeyFacts({ items }) {
  return (
    <dl className="di-facts">
      {items.map(([term, value]) => (
        <div key={term}><dt>{term}</dt><dd>{value}</dd></div>
      ))}
    </dl>
  );
}

/* Deliverables or "what's included". */
export function Checklist({ items, columns, ...props }) {
  return (
    <ul {...props} className="di-checklist" data-columns={columns}>
      {items.map((item, i) => (
        <li key={i}>
          <span className="di-check" aria-hidden="true"><Icon name="check" size={16} /></span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

/* Numbered process. The list is an <ol>, so the drawn numbers are hidden from screen
   readers. layout="row" runs across on wide screens and stacks on narrow ones. */
export function Steps({ items, layout, level = 3, label }) {
  const H = `h${level}`;
  return (
    <ol className="di-steps" data-layout={layout} aria-label={label}>
      {items.map(({ title, text }, i) => (
        <li key={title}>
          <span className="di-step-num" aria-hidden="true">{i + 1}</span>
          <div className="di-step-body">
            <H className="di-item-title">{title}</H>
            <p>{text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

/* Several inputs that add up to a result. The plus signs and arrows are decorative, so say
   how the parts relate in the section's lead text. */
export function BuildUp({ inputs, outcomes, level = 3 }) {
  const H = `h${level}`;
  return (
    <div className="di-buildup">
      <ul className="di-buildup-inputs">
        {inputs.map(({ icon, title, text }) => (
          <li key={title}>
            <IconTile name={icon} />
            <H className="di-item-title">{title}</H>
            <p>{text}</p>
          </li>
        ))}
      </ul>
      {outcomes.map(({ icon, title, text, extra }, i) => (
        <div key={title} className="di-buildup-outcome" data-final={i === outcomes.length - 1 || undefined}>
          <IconTile name={icon} tone={i === outcomes.length - 1 ? "gold" : "info"} />
          <div>
            <H className="di-item-title">{title}</H>
            <p>{text}</p>
            {extra}
          </div>
        </div>
      ))}
    </div>
  );
}

/* Short labels in a row. Not interactive; use React Aria TagGroup for removable tags. */
export function ChipList({ items, label }) {
  return <ul className="di-chips" aria-label={label}>{items.map((t) => <li key={t}>{t}</li>)}</ul>;
}

/* Dirigo's Now, Next and North Star plan. Each phase: { title, summary, items } and each
   item: { title, owner, effort }. */
export function Roadmap({ phases, level = 3 }) {
  const H = `h${level}`;
  return (
    <ol className="di-roadmap">
      {phases.map(({ title, summary, items }, i) => (
        <li key={title} data-phase={i + 1}>
          <div className="di-roadmap-head">
            <H className="di-item-title">{title}</H>
            <p>{summary}</p>
          </div>
          <ul>
            {items.map((item) => (
              <li key={item.title}>
                <strong>{item.title}</strong>
                {item.owner && <span>Owner: {item.owner}</span>}
                {item.effort && <span>Effort: {item.effort}</span>}
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ol>
  );
}

/* A client quote. size="lg" suits one long quote on its own; use the default in a grid.
   Use the client's exact words, and only with permission to name them. */
export function Testimonial({ quote, name, role, size }) {
  const initials = name.split(/\s+/).map((w) => w[0]).slice(0, 2).join("");
  return (
    <figure className="di-testimonial" data-size={size}>
      <blockquote><p>{quote}</p></blockquote>
      <figcaption>
        <span className="di-avatar" aria-hidden="true">{initials}</span>
        <span><strong>{name}</strong><span>{role}</span></span>
      </figcaption>
    </figure>
  );
}

/* A side point worth noticing in the flow of a page. For status messages, use .di-notice. */
export function Callout({ icon = "search", title, level = 3, children }) {
  const H = `h${level}`;
  return (
    <div className="di-callout">
      <IconTile name={icon} tone="gold" />
      <div>
        {title && <H className="di-item-title">{title}</H>}
        {children}
      </div>
    </div>
  );
}

/* Side-by-side comparison. A native table, because there is nothing to select or sort.
   On narrow screens each row stacks, and each cell repeats its column name. */
export function CompareTable({ caption, columns, rows, highlight }) {
  return (
    <table className="di-compare" role="table">
      <caption>{caption}</caption>
      <thead role="rowgroup">
        <tr role="row">
          <td role="cell"></td>
          {columns.map((c, i) => <th key={c} scope="col" role="columnheader" data-highlight={i === highlight || undefined}>{c}</th>)}
        </tr>
      </thead>
      <tbody role="rowgroup">
        {rows.map(([head, ...cells]) => (
          <tr key={head} role="row">
            <th scope="row" role="rowheader">{head}</th>
            {cells.map((cell, i) => (
              <td key={i} role="cell" data-highlight={i === highlight || undefined}>
                <span className="di-compare-label" aria-hidden="true">{columns[i]}</span>
                {cell}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/* Rating for a finding. The word carries the meaning; bars and color back it up. */
const SEVERITY = { Critical: 4, Major: 3, Moderate: 2, Minor: 1 };
export function Severity({ rating }) {
  const n = SEVERITY[rating];
  return (
    <span className="di-severity" data-level={n}>
      <svg aria-hidden="true" width="18" height="14" viewBox="0 0 18 14">
        {[1, 2, 3, 4].map((b) => (
          <rect key={b} x={(b - 1) * 4.6 + 0.5} y={13.5 - b * 3.2} width="3" height={b * 3.2 - 0.5} fill={b <= n ? "currentColor" : "none"} stroke="currentColor" />
        ))}
      </svg>
      {rating}
    </span>
  );
}

/* Questions and answers on React Aria Disclosure. Several can be open at once. Answers take
   any content, including links. */
export function Faq({ items, level = 3 }) {
  const [open, setOpen] = useState(new Set());
  const allOpen = open.size === items.length;
  return (
    <div className="di-faq">
      {items.length > 2 && (
        <Button data-variant="quiet" className="react-aria-Button di-faq-toggle" onPress={() => setOpen(allOpen ? new Set() : new Set(items.map((_, i) => i)))}>
          {allOpen ? "Close all answers" : "Open all answers"}
        </Button>
      )}
      <DisclosureGroup allowsMultipleExpanded expandedKeys={open} onExpandedChange={setOpen}>
        {items.map(({ q, a }, i) => (
          <Disclosure key={i} id={i}>
            <Heading level={level}><Button slot="trigger">{q}</Button></Heading>
            <DisclosurePanel><p>{a}</p></DisclosurePanel>
          </Disclosure>
        ))}
      </DisclosureGroup>
    </div>
  );
}
