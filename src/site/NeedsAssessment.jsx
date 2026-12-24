import { Breadcrumb, Breadcrumbs, Link } from "react-aria-components";
import { LIVE, PAGES, SCHEDULE_15, SiteFooter, SiteHeader } from "./Chrome.jsx";
import {
  BuildUp, ButtonLink, Checklist, ChipList, CtaSection, Faq, Hero, KeyFacts, LinkGrid,
  OnThisPage, Prose, Section, Split, Steps, Testimonial,
} from "../ui/index.js";

/* dirigointeractive.com/accessibility-needs-assessment/ rebuilt with the content components.
   Copy is from the live page. Only the key facts and jump links are new, and the facts
   reuse the page's own wording. */

const FAQ = [
  { q: "How long does a needs assessment take?", a: "It depends on the size of your organization and how quickly we can meet with your team. It’s a light lift on your side, and it can be as quick as three to four weeks. We’ll give you a timeline when we scope it together." },
  { q: "We already ran a free website scan. Do we still need this?", a: "A scan checks one website against rules a tool can test. A needs assessment looks across your whole digital presence, including portals, maps, documents, email, and social media, and at the people and processes behind your content. It’s independent, done by expert practitioners who test the way people actually use your services." },
  { q: "What happens after the assessment?", a: "You get a prioritized roadmap. Depending on what we find, next steps might include deeper audits of specific assets, staff training, document remediation, or accessible procurement and governance. The assessment also gives you what you need to scope and budget that work." },
  { q: "Can we do this through our council of governments or municipal association?", a: <>Often, yes. See <Link href={`${LIVE}/regional-partnerships/`}>regional partnerships</Link> for how member towns access our services through a regional agreement.</> },
];

const RELATED = [
  [`${LIVE}/accessibility-training/`, "Accessibility training"],
  [`${LIVE}/accessible-procurement/`, "Accessibility governance and procurement"],
  [`${LIVE}/municipalities/`, "For municipalities"],
  [`${LIVE}/regional-partnerships/`, "Regional partnerships"],
  [`${LIVE}/accessibility-remediation/`, "Accessibility remediation"],
  [PAGES.planning, "Accessibility strategic planning"],
  [`${LIVE}/accessibility-audits/`, "In-depth accessibility audits"],
  [`${LIVE}/inclusive-design/`, "Inclusive design"],
  [`${LIVE}/ongoing-accessibility-support/`, "Ongoing accessibility support"],
  [`${LIVE}/accessible-development-operations/`, "Accessible development operations"],
];

export default function NeedsAssessment() {
  return (
    <div className="site">
      <SiteHeader current="services" />
      <main id="main">
        <Hero
          breadcrumbs={
            <Breadcrumbs>
              <Breadcrumb><Link href={PAGES.home}>Home</Link></Breadcrumb>
              <Breadcrumb><Link href={PAGES.services}>Services</Link></Breadcrumb>
              <Breadcrumb><Link aria-current="page">Needs assessment</Link></Breadcrumb>
            </Breadcrumbs>
          }
          title="Digital Accessibility Needs Assessment"
          lead="A health check of your public-facing digital services and the people and processes behind them. We assess what we find for impact and risk, and give you a prioritized roadmap of what to fix first, with light demands on your team’s time."
          actions={<ButtonLink href={SCHEDULE_15} arrow>Schedule a 15-minute conversation</ButtonLink>}
          image={{
            src: `${LIVE}/wp-content/uploads/2026/12/hero-accessibility-needs-assessment-1024x683.png`,
            alt: "Two women review a wall of notes and screenshots, one looking closely through a magnifying glass.",
            width: 1024, height: 683,
          }}
        />

        <OnThisPage items={[
          ["#look", "What we look at"], ["#get", "What you get"], ["#expect", "What to expect"], ["#faq", "Questions"],
        ]} />

        <Section eyebrow="What it is" title="A clear picture of where you stand">
          <Split>
            <Prose>
              <p>Most organizations know they have accessibility gaps but not where the real exposure sits or what to tackle first. A needs assessment gives you a documented picture of where you stand, so you can reduce risk and focus a limited budget on what matters most.</p>
            </Prose>
            <KeyFacts items={[
              ["Timeline", "As quick as three to four weeks"],
              ["Your team’s time", "A light lift on your side"],
              ["Tested against", "WCAG 2.1 or 2.2 AA"],
              ["You end up with", "A prioritized roadmap"],
            ]} />
          </Split>
        </Section>

        <Section
          id="look" surface="subtle" eyebrow="What we look at" title="Your whole digital presence, beyond the homepage"
          lead="We look at three things, assess what we find for impact and risk, and turn it into a roadmap you can act on."
        >
          <BuildUp
            inputs={[
              { icon: "globe", title: "Public-facing digital services", text: "Websites, payment and permit portals, interactive maps, PDFs and other documents, email, social media, and kiosks." },
              { icon: "testing", title: "Accessibility testing", text: "Testing against WCAG 2.1 or 2.2 AA, including with assistive technology, with a severity rating for each finding." },
              { icon: "people", title: "People and processes", text: "How content gets created and published, who owns what, and where accessibility fits into the work today." },
            ]}
            outcomes={[
              { icon: "gauge", title: "Impact and risk assessment", text: "We rate every finding by its impact on the people you serve and its risk to your organization, so your priorities reflect what matters most." },
              { icon: "roadmap", title: "A prioritized strategic roadmap", text: "What to fix first, what can wait and what it will take, laid out as a Now, Next and North Star plan.", extra: <ChipList label="Roadmap phases" items={["Now", "Next", "North Star"]} /> },
            ]}
          />
        </Section>

        <Section id="get" surface="tint" eyebrow="What you get" title="Deliverables you can act on">
          <Split>
            <Checklist items={[
              "A strategic report with your findings, impact and risk ratings, and the roadmap",
              "A summary of stakeholder research with the people who publish and manage your content",
              "The foundation to scope and budget any audits, training or remediation that follow",
            ]} />
            <div className="di-panel">
              <h3 className="di-item-title">Optional add-ons</h3>
              <p>When you want more detail:</p>
              <ul>
                <li>Department-specific plans</li>
                <li>A vendor and ACR review</li>
                <li>A PDF remediation plan</li>
                <li>Process and policy recommendations</li>
              </ul>
            </div>
          </Split>
        </Section>

        <Section id="expect" eyebrow="How it works" title="What to expect">
          <Steps layout="row" label="How a Digital Accessibility Needs Assessment runs" items={[
            { title: "Kickoff", text: "We meet your team, confirm scope, and agree who we should talk to." },
            { title: "Discovery", text: "We evaluate your digital assets and explore the people, process and technology behind your content." },
            { title: "Midpoint check-in", text: "We share early observations and confirm we are focused on what matters to you." },
            { title: "Final readout", text: "We walk you through the findings, risk ratings, and roadmap, and answer your questions." },
            { title: "Follow-up", text: "After the readout, we check in on progress and help you plan next steps." },
          ]} />
        </Section>

        <Section surface="brand" layout="aside" eyebrow="An independent view" title="A fresh set of eyes on your digital services">
          <Prose>
            <p>Your vendors shouldn’t be the ones assessing their own work. We give you an independent view of your websites, platforms and documents, so you know where things really stand before you decide what to fix and what to ask of your vendors. We’re disability-owned and practitioner-led, and we test with assistive technology as well as automated scans.</p>
          </Prose>
        </Section>

        <Section title="What a client says" align="center">
          <Testimonial
            size="lg" name="Becky Taylor-Chase" role="Town Administrator, Town of Pownal"
            quote="For a small town, digital accessibility can feel like a big, technical challenge, and knowing where to begin isn’t always easy. Dirigo Interactive gave us a clear path forward and a trusted partner to guide us through the process. Their needs assessment helped us identify where to focus our efforts, and their training equipped our staff with practical skills we can put to use right away. We look forward to continuing our work with Dirigo Interactive."
          />
        </Section>

        <Section id="faq" layout="aside" surface="subtle" eyebrow="FAQ" title="Questions about needs assessments">
          <Faq items={FAQ} />
        </Section>

        <Section title="Related services">
          <LinkGrid items={RELATED} />
        </Section>

        <CtaSection
          eyebrow="Get started" title="Find out where you stand"
          lead="Fifteen minutes is enough to talk through your situation and whether a needs assessment is the right first step."
        >
          <ButtonLink href={SCHEDULE_15} arrow>Schedule a 15-minute conversation</ButtonLink>
          <ButtonLink href={`${PAGES.contact}#write`} variant="white">Write to us</ButtonLink>
        </CtaSection>
      </main>
      <SiteFooter />
    </div>
  );
}
