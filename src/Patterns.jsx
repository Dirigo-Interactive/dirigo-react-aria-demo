import { useState } from "react";
import { Button, Disclosure, DisclosurePanel, Heading, Link } from "react-aria-components";
import DemoBar from "./DemoBar.jsx";
import {
  Actions, BuildUp, ButtonLink, Callout, Card, CardGrid, Checklist, ChipList, ChoiceCards,
  CompareTable, CtaSection, Faq, Hero, KeyFacts, LinkGrid, OnThisPage, Roadmap, Section,
  Severity, Steps, Testimonial,
} from "./ui/index.js";

/* Library page for the content components. Example copy comes from the live site unless it
   is marked as sample content. */

const NEEDS = "./needs-assessment.html";
const PLANNING = "./strategic-planning.html";

const MAP = [
  ["Title, summary, one call to action and a picture", "Hero", "Both pages"],
  ["Timeline, standard and effort, now in the FAQ and body text", "KeyFacts", "New"],
  ["Small label, heading and a short intro", "Section", "Both pages"],
  ["Three parts of a service", "Card in a CardGrid", "Strategic planning"],
  ["Three inputs that lead to a rating and a roadmap", "BuildUp", "Needs assessment"],
  ["Deliverables", "Checklist", "Both pages"],
  ["Five-step process", "Steps", "Needs assessment"],
  ["Now, Next and North Star", "Roadmap", "Named on the page, not shown"],
  ["Long client quote with name, role and organization", "Testimonial, large", "Both pages"],
  ["A side point with a link to another service", "Callout", "Strategic planning"],
  ["Questions, some with links in the answer", "Faq", "Both pages"],
  ["Six to ten links to other services", "LinkGrid", "Both pages"],
  ["Closing pitch with two ways to get in touch", "CtaSection", "Both pages"],
];

const GROUPS = [
  ["Overview", [["map", "Content and components"], ["pages", "Example pages"]]],
  ["Page structure", [["hero", "Hero"], ["sections", "Sections and surfaces"], ["buttons", "Button links"], ["cta", "Closing call to action"], ["onpage", "On this page"]]],
  ["Cards", [["cards", "Cards"], ["choices", "Choice cards"], ["links", "Link grid"]]],
  ["Explaining a service", [["facts", "Key facts"], ["buildup", "Build-up"], ["steps", "Steps"], ["checklist", "Checklist"], ["roadmap", "Roadmap"], ["compare", "Comparison"]]],
  ["Proof and detail", [["testimonial", "Testimonial"], ["callout", "Callout"], ["faq", "FAQ"], ["severity", "Severity and chips"]]],
];

function Pattern({ id, title, use, code, bleed, children }) {
  return (
    <section id={id} className="lib-pattern" aria-labelledby={`${id}-h`}>
      <h3 id={`${id}-h`}>{title}</h3>
      <p className="lib-use">{use}</p>
      <div className="lib-stage" data-bleed={bleed || undefined}>{children}</div>
      {code && (
        <Disclosure className="react-aria-Disclosure lib-code">
          <Heading level={4}><Button slot="trigger">Code for {title}</Button></Heading>
          <DisclosurePanel><pre><code>{code}</code></pre></DisclosurePanel>
        </Disclosure>
      )}
    </section>
  );
}

const STEPS = [
  { title: "Kickoff", text: "We meet your team, confirm scope, and agree who we should talk to." },
  { title: "Discovery", text: "We evaluate your digital assets and explore the people, process and technology behind your content." },
  { title: "Midpoint check-in", text: "We share early observations and confirm we are focused on what matters to you." },
];

export default function Patterns() {
  const [start, setStart] = useState("unsure");
  return (
    <>
      <a className="di-skip-link" href="#main">Skip to main content</a>
      <DemoBar current="patterns" />
      <header className="demo-header">
        <div className="demo-wrap">
          <p className="demo-eyebrow">Dirigo Interactive</p>
          <h1>Content patterns</h1>
          <p>Cards, sections and other building blocks for service pages, in the Idea B style. They were chosen by going through the needs assessment and strategic planning pages on the live site.</p>
        </div>
      </header>

      <div className="demo-wrap demo-layout lib-layout">
        <nav aria-label="Patterns" className="demo-toc lib-toc">
          <div>
            {GROUPS.map(([group, items]) => (
              <div key={group}>
                <p id={`toc-${items[0][0]}`}>{group}</p>
                <ul aria-labelledby={`toc-${items[0][0]}`}>
                  {items.map(([id, label]) => <li key={id}><a href={`#${id}`}>{label}</a></li>)}
                </ul>
              </div>
            ))}
          </div>
        </nav>

        <main id="main">
          <h2>Overview</h2>
          <section id="map" className="lib-pattern" aria-labelledby="map-h">
            <h3 id="map-h">Content and components</h3>
            <p className="lib-use">What the two live pages contain, and the component that now handles each kind of content.</p>
            <div className="demo-scroll" tabIndex={0} role="region" aria-label="Content and components table">
              <table className="lib-map">
                <thead><tr><th scope="col">Content</th><th scope="col">Component</th><th scope="col">Where it appears today</th></tr></thead>
                <tbody>{MAP.map(([what, comp, where]) => <tr key={what}><td>{what}</td><th scope="row">{comp}</th><td>{where}</td></tr>)}</tbody>
              </table>
            </div>
          </section>

          <Pattern id="pages" title="Example pages" use="Both live pages, rebuilt with these components and their current copy.">
            <CardGrid>
              <Card title="Digital Accessibility Needs Assessment" href={NEEDS} icon="search" level={4}>The longest service page: build-up, steps, add-ons and a four-question FAQ.</Card>
              <Card title="Accessibility strategic planning" href={PLANNING} icon="roadmap" level={4}>A shorter page: cards, callout and a two-column checklist.</Card>
            </CardGrid>
          </Pattern>

          <h2>Page structure</h2>
          <Pattern id="hero" bleed title="Hero" use="Opens every service page. Keep the lead to two or three sentences and give it one call to action."
            code={`<Hero\n  title="Accessibility strategic planning"\n  lead="Turn what you know into a phased plan…"\n  actions={<ButtonLink href="…" arrow>Schedule a 15-minute conversation</ButtonLink>}\n  image={{ src, alt, width, height }}\n/>`}>
            <Hero level={4} wave={false} title="Accessibility strategic planning" lead="Turn what you know into a phased plan your leadership can fund and your departments can follow." actions={<ButtonLink href="#hero" arrow>Schedule a 15-minute conversation</ButtonLink>} />
          </Pattern>

          <Pattern id="sections" bleed title="Sections and surfaces" use="A section has a heading, an optional small label and an optional lead. Alternate surfaces to separate topics, use brand once per page at most, and don’t put tint next to brand, because they match in the dark theme. Components inside a brand surface switch to on-dark colors by themselves."
            code={`<Section surface="brand" eyebrow="An independent view" title="A fresh set of eyes">\n  …\n</Section>\n\nsurface: "canvas" | "subtle" | "tint" | "brand" | "blue"`}>
            {[["canvas", "Canvas"], ["subtle", "Subtle"], ["tint", "Tint"], ["brand", "Brand"], ["blue", "Blue"]].map(([s, name]) => (
              <Section key={s} surface={s} level={4} eyebrow="Small label" title={`${name} surface`}><p>Body text with <Link href="#sections">a link</Link>.</p></Section>
            ))}
          </Pattern>

          <Pattern id="buttons" title="Button links" use="For going somewhere. For doing something on the page, use a React Aria Button. Use gold for the main action, once per section."
            code={`<ButtonLink href="…" arrow>Schedule a 15-minute conversation</ButtonLink>\n<ButtonLink href="…" variant="outline">Our services</ButtonLink>`}>
            <Actions>
              <ButtonLink href="#buttons" arrow>Schedule a 15-minute conversation</ButtonLink>
              <ButtonLink href="#buttons" variant="outline">Our services</ButtonLink>
              <ButtonLink href="#buttons" variant="outline" size="sm">Small</ButtonLink>
            </Actions>
          </Pattern>

          <Pattern id="cta" bleed title="Closing call to action" use="Ends the page. Write a heading for that page instead of repeating one across the site."
            code={`<CtaSection eyebrow="Get started" title="Plan your next phase" lead="…">\n  <ButtonLink href="…" arrow>Schedule a 15-minute conversation</ButtonLink>\n  <ButtonLink href="…" variant="white">Write to us</ButtonLink>\n</CtaSection>`}>
            <CtaSection level={4} eyebrow="Get started" title="Plan your next phase" lead="Tell us where you are today, and we’ll show you what a phased plan could look like.">
              <ButtonLink href="#cta" arrow>Schedule a 15-minute conversation</ButtonLink>
              <ButtonLink href="#cta" variant="white">Write to us</ButtonLink>
            </CtaSection>
          </Pattern>

          <Pattern id="onpage" title="On this page" use="Jump links for pages with more than about five sections. It stays put when the page scrolls, so it never covers what has focus."
            code={`<OnThisPage items={[["#look", "What we look at"], ["#faq", "Questions"]]} />`}>
            <OnThisPage label="Jump to" items={[["#hero", "Hero"], ["#cards", "Cards"], ["#faq", "FAQ"]]} />
          </Pattern>

          <h2>Cards</h2>
          <Pattern id="cards" title="Cards" use="For a few parallel items, each with a title and a sentence or two. Cards are list items in a CardGrid, so screen readers say how many there are. Give a card one destination: either the whole card is a link, or it has a footer link."
            code={`<CardGrid min="260px">\n  <Card icon="layers" title="Priorities and phases">…</Card>\n  <Card variant="raised" href="…" title="Linked card">…</Card>\n  <Card variant="tint" footer={<Link href="…">Named link</Link>} title="…">…</Card>\n</CardGrid>\n\nvariant: "outline" | "raised" | "tint" | "brand"   layout: "row"`}>
            <h4>Styles</h4>
            <CardGrid min="300px">
              <Card icon="layers" title="Outline" level={5}>The default. We sequence the work by impact and risk.</Card>
              <Card icon="people" tone="success" variant="raised" title="Raised" level={5}>Adds a shadow, for cards on a tinted surface.</Card>
              <Card icon="tools" tone="warning" variant="tint" title="Tint" level={5}>A quieter fill with no border.</Card>
              <Card icon="shield" tone="gold" variant="brand" title="Brand" level={5}>One card that needs to stand out from the rest.</Card>
            </CardGrid>
            <h4>Whole-card link, badge and footer link</h4>
            <CardGrid min="260px">
              <Card icon="search" title="Digital Accessibility Needs Assessment" href={NEEDS} level={5}>The whole card is the link, and its name is the title.</Card>
              <Card icon="roadmap" title="Accessibility strategic planning" level={5} badge={<span className="di-badge" data-tone="success">Often the next step</span>} footer={<Link href={PLANNING}>Read about strategic planning</Link>}>Use a footer link when the card also holds other content.</Card>
            </CardGrid>
            <h4>Row layout</h4>
            <CardGrid min="320px">
              <Card layout="row" icon="cost" title="Cost" level={5}>What fixing the barriers will cost.</Card>
              <Card layout="row" icon="clock" title="Time" level={5}>How long it will take.</Card>
            </CardGrid>
          </Pattern>

          <Pattern id="choices" title="Choice cards" use="For picking from a few options that need explaining, such as a scoping form. Built on React Aria RadioGroup or CheckboxGroup, so arrow keys, Space and form values work as usual."
            code={`<ChoiceCards label="Where are you today?" value={value} onChange={setValue}\n  options={[{ value: "unsure", title: "…", text: "…" }]} />\n<ChoiceCards multiple label="Optional add-ons" options={…} />`}>
            <ChoiceCards label="Where are you today?" value={start} onChange={setStart} options={[
              { value: "unsure", title: "We’re not sure where we stand", text: "A needs assessment is the first step we recommend." },
              { value: "assessed", title: "We have a recent assessment or audit", text: "Strategic planning can start from there, whoever did it." },
            ]} />
            <ChoiceCards multiple label="Optional add-ons" description="Choose any that would help." defaultValue={["vendor"]} options={[
              { value: "department", title: "Department-specific plans" },
              { value: "vendor", title: "Vendor and ACR review" },
              { value: "pdf", title: "PDF remediation plan" },
              { value: "policy", title: "Process and policy recommendations" },
            ]} />
          </Pattern>

          <Pattern id="links" title="Link grid" use="Related services and next reads. Six or fewer is easier to choose from than ten."
            code={`<LinkGrid items={[["/accessibility-training/", "Accessibility training"]]} />`}>
            <LinkGrid items={[[NEEDS, "Digital Accessibility Needs Assessment"], [PLANNING, "Accessibility strategic planning"], ["./services.html", "All services"]]} />
          </Pattern>

          <h2>Explaining a service</h2>
          <Pattern id="facts" title="Key facts" use="What people look for first. Keep each value to a few words."
            code={`<KeyFacts items={[["Timeline", "As quick as three to four weeks"]]} />`}>
            <KeyFacts items={[["Timeline", "As quick as three to four weeks"], ["Tested against", "WCAG 2.1 or 2.2 AA"], ["You end up with", "A prioritized roadmap"]]} />
          </Pattern>

          <Pattern id="buildup" title="Build-up" use="Several inputs that combine into a result. The plus signs and arrows are hidden from screen readers, so explain the relationship in the section’s lead."
            code={`<BuildUp\n  inputs={[{ icon: "globe", title: "…", text: "…" }]}\n  outcomes={[{ icon: "gauge", title: "…", text: "…" }]}\n/>`}>
            <BuildUp level={4}
              inputs={[
                { icon: "globe", title: "Public-facing digital services", text: "Websites, portals, maps, documents, email, social media, and kiosks." },
                { icon: "testing", title: "Accessibility testing", text: "Including with assistive technology." },
                { icon: "people", title: "People and processes", text: "How content gets created and published, and who owns what." },
              ]}
              outcomes={[{ icon: "roadmap", title: "A prioritized strategic roadmap", text: "What to fix first, what can wait and what it will take." }]} />
          </Pattern>

          <Pattern id="steps" title="Steps" use="A process in order. Use the row layout for up to five short steps; it stacks on narrow screens."
            code={`<Steps layout="row" label="How it runs" items={[{ title: "Kickoff", text: "…" }]} />`}>
            <h4>Row</h4>
            <Steps level={5} layout="row" label="Example process, row layout" items={STEPS} />
            <h4>Stacked</h4>
            <Steps level={5} label="Example process, stacked layout" items={STEPS} />
          </Pattern>

          <Pattern id="checklist" title="Checklist" use="Deliverables or what’s included. Put optional extras in a separate panel so they don’t read as included."
            code={`<Checklist columns={2} items={["A leadership readout your team can present"]} />`}>
            <Checklist columns={2} items={["An organization-wide plan with department detail where it counts", "Cost, timeline and training estimates for budgeting", "In-depth audits where an area needs a closer look", "A leadership readout your team can present"]} />
          </Pattern>

          <Pattern id="roadmap" title="Roadmap" use="The Now, Next and North Star plan clients receive. The live page names it but doesn’t show it. The entries below are sample content, not a client’s plan."
            code={`<Roadmap phases={[{\n  title: "Now", summary: "What to fix first",\n  items: [{ title: "…", owner: "…", effort: "…" }],\n}]} />`}>
            <Roadmap level={4} phases={[
              { title: "Now", summary: "What to fix first", items: [{ title: "Sample: fix form labels in the payment portal", owner: "Sample department", effort: "Small" }, { title: "Sample: publish new agendas as accessible documents", owner: "Sample department", effort: "Medium" }] },
              { title: "Next", summary: "What can wait", items: [{ title: "Sample: train staff who publish content", owner: "Sample department", effort: "Medium" }] },
              { title: "North Star", summary: "Where you’re headed", items: [{ title: "Sample: accessibility terms in every vendor contract", owner: "Sample department", effort: "Large" }] },
            ]} />
          </Pattern>

          <Pattern id="compare" title="Comparison" use="Two options against the same questions. This one is taken from the FAQ answer about free website scans. Each row stacks on narrow screens."
            code={`<CompareTable caption="…" columns={["Free website scan", "Needs assessment"]} highlight={1}\n  rows={[["What it covers", "One website", "Your whole digital presence"]]} />`}>
            <CompareTable caption="A free scan and a needs assessment" highlight={1} columns={["Free website scan", "Needs assessment"]} rows={[
              ["What it covers", "One website", "Your whole digital presence, including portals, maps, documents, email, and social media, and the people and processes behind your content"],
              ["How it checks", "Rules a tool can test", "Expert practitioners who test the way people actually use your services"],
            ]} />
          </Pattern>

          <h2>Proof and detail</h2>
          <Pattern id="testimonial" title="Testimonial" use="The client’s exact words, with name, role and organization. The large size holds a full paragraph; use the card size for shorter quotes side by side."
            code={`<Testimonial size="lg" quote="…" name="Tom Bell" role="Communications Director, …" />`}>
            <Testimonial quote="A regional approach to digital accessibility that none of us could have tackled alone." name="Tom Bell" role="Communications Director, Greater Portland Council of Governments" />
          </Pattern>

          <Pattern id="callout" title="Callout" use="A side point worth noticing, often with a link to another service. It isn’t a status message; use a notice for those."
            code={`<Callout icon="search" title="Optional title"><p>…</p></Callout>`}>
            <Callout><p>Where an area needs a closer look, we add in-depth accessibility audits so the plan rests on evidence.</p></Callout>
          </Pattern>

          <Pattern id="faq" title="FAQ" use="Built on React Aria Disclosure. Several answers can stay open, and people can open them all at once to search or print. Don’t hide something here that every buyer needs."
            code={`<Faq items={[{ q: "Can a smaller municipality do this?", a: "Yes. …" }]} />`}>
            <Faq level={4} items={[
              { q: "Do we need a Digital Accessibility Needs Assessment first?", a: <>No. It’s the first step we recommend, and many organizations add strategic planning to a <Link href={NEEDS}>Digital Accessibility Needs Assessment</Link>.</> },
              { q: "Can a smaller municipality do this?", a: "Yes. We scale the plan to your size." },
              { q: "Will the plan include our vendors?", a: "Yes. The plan covers vendor platforms alongside your own content." },
            ]} />
          </Pattern>

          <Pattern id="severity" title="Severity and chips" use="Severity ratings for findings, shown by word, bar count and color. Chips are plain labels, such as the kinds of asset a review covers."
            code={`<Severity rating="Critical" />\n<ChipList label="Assets reviewed" items={["Websites", "Portals"]} />`}>
            <div className="demo-row">{["Critical", "Major", "Moderate", "Minor"].map((r) => <Severity key={r} rating={r} />)}</div>
            <ChipList label="Assets reviewed" items={["Websites", "Payment and permit portals", "Interactive maps", "PDFs and documents", "Email", "Social media", "Kiosks"]} />
          </Pattern>
        </main>
      </div>
    </>
  );
}
