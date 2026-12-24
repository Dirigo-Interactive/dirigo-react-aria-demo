import { Breadcrumb, Breadcrumbs, Link } from "react-aria-components";
import { LIVE, PAGES, SCHEDULE_15, SiteFooter, SiteHeader } from "./Chrome.jsx";
import {
  ButtonLink, Callout, Card, CardGrid, Checklist, CtaSection, Faq, Hero, KeyFacts, LinkGrid,
  Prose, Section, Split, Testimonial,
} from "../ui/index.js";

/* dirigointeractive.com/accessibility-strategic-planning/ rebuilt with the content
   components. Copy is from the live page; the key facts restate its "Why it matters" text. */

const AUDITS = `${LIVE}/accessibility-audits/`;

const FAQ = [
  { q: "Do we need a Digital Accessibility Needs Assessment first?", a: <>No. It’s the first step we recommend, and many organizations add strategic planning to a <Link href={PAGES.assessment}>Digital Accessibility Needs Assessment</Link>. If you already know where you stand, from a recent assessment or audit by us or someone else, we can start the plan from there.</> },
  { q: "Can a smaller municipality do this?", a: "Yes. We scale the plan to your size. A small town’s plan may be a few pages with clear owners, while a city’s plan may include detail for each department." },
  { q: "Will the plan include our vendors?", a: "Yes. Vendor platforms such as payment and permitting systems are a common source of barriers, so the plan covers them alongside your own content." },
];

const RELATED = [
  [PAGES.assessment, "Digital Accessibility Needs Assessment"],
  [`${LIVE}/accessibility-remediation/`, "Accessibility remediation"],
  [`${LIVE}/accessible-procurement/`, "Accessibility governance and procurement"],
  [`${LIVE}/accessibility-training/`, "Accessibility training"],
  [`${LIVE}/ongoing-accessibility-support/`, "Ongoing accessibility support"],
  [AUDITS, "In-depth accessibility audits"],
];

export default function StrategicPlanning() {
  return (
    <div className="site">
      <SiteHeader current="services" />
      <main id="main">
        <Hero
          breadcrumbs={
            <Breadcrumbs>
              <Breadcrumb><Link href={PAGES.home}>Home</Link></Breadcrumb>
              <Breadcrumb><Link href={PAGES.services}>Services</Link></Breadcrumb>
              <Breadcrumb><Link aria-current="page">Strategic planning</Link></Breadcrumb>
            </Breadcrumbs>
          }
          title="Accessibility strategic planning"
          lead="Turn what you know into a phased plan your leadership can fund and your departments can follow. We build it with your team, starting from what you already know about where you stand."
          actions={<ButtonLink href={SCHEDULE_15} arrow>Schedule a 15-minute conversation</ButtonLink>}
          image={{
            src: `${LIVE}/wp-content/uploads/2026/12/hero-accessibility-strategic-planning-1024x683.png`,
            alt: "An older man with a cane points along a project roadmap while a younger colleague takes notes.",
            width: 1024, height: 683,
          }}
        />

        <Section eyebrow="Why it matters" title="Leaders need to know cost, time and ownership">
          <Split>
            <Prose>
              <p>Knowing where the barriers are is a start. Leadership still needs to know what fixing them will cost, how long it will take and who owns each piece.</p>
              <p>A plan answers those questions. It turns accessibility into a funded, phased program, so residents see steady progress and your team knows what comes next.</p>
            </Prose>
            <KeyFacts items={[
              ["Cost", "What fixing the barriers will cost"],
              ["Time", "How long it will take"],
              ["Ownership", "Who owns each piece"],
            ]} />
          </Split>
        </Section>

        <Section surface="subtle" eyebrow="What the plan covers" title="A plan built around how you work">
          <CardGrid min="280px">
            <Card icon="layers" title="Priorities and phases">We sequence the work by impact and risk, so the services residents rely on most come first.</Card>
            <Card icon="people" title="People and ownership">We work with the departments that own content, documents and services, so every phase has an owner.</Card>
            <Card icon="tools" title="Vendors, documents and tools">The plan covers the vendor platforms, documents and publishing tools your services depend on.</Card>
          </CardGrid>
          <div className="di-after">
            <Callout icon="search">
              <p>Where an area needs a closer look, we add <Link href={AUDITS}>in-depth accessibility audits</Link> so the plan rests on evidence.</p>
            </Callout>
          </div>
        </Section>

        <Section eyebrow="What you get" title="A plan you can fund and follow">
          <Checklist columns={2} items={[
            "An organization-wide plan with department detail where it counts",
            "Cost, timeline and training estimates for budgeting",
            "In-depth audits where an area needs a closer look",
            "A leadership readout your team can present",
          ]} />
        </Section>

        <Section surface="brand" title="What a client says" align="center">
          <Testimonial
            size="lg" name="Tom Bell" role="Communications Director, Greater Portland Council of Governments"
            quote="Dirigo Interactive helped GPCOG and our member communities take a regional approach to digital accessibility that none of us could have tackled alone. They conducted our needs assessment, delivered strategic recommendations prioritized by risk, and provided training that gave our staff the skills to start making real improvements. Their model met us where we were and helped us build capacity across the region."
          />
        </Section>

        <Section id="faq" layout="aside" eyebrow="FAQ" title="Questions about strategic planning">
          <Faq items={FAQ} />
        </Section>

        <Section surface="subtle" title="Related services">
          <LinkGrid items={RELATED} />
        </Section>

        <CtaSection
          eyebrow="Get started" title="Plan your next phase"
          lead="Tell us where you are today, and we’ll show you what a phased plan could look like."
        >
          <ButtonLink href={SCHEDULE_15} arrow>Schedule a 15-minute conversation</ButtonLink>
          <ButtonLink href={`${PAGES.contact}#write`} variant="white">Write to us</ButtonLink>
        </CtaSection>
      </main>
      <SiteFooter />
    </div>
  );
}
