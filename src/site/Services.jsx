import {
  Button,
  Disclosure,
  DisclosureGroup,
  DisclosurePanel,
  Heading,
  Link,
} from "react-aria-components";
import { Arrow, CtaBand, Eyebrow, Icon, LIVE, PAGES, SCHEDULE_15, PageHero, SiteFooter, SiteHeader } from "./Chrome.jsx";

/* Services landing page. Content is drawn from the live site's audience pages
   (municipalities, schools and libraries), condensed. */

const AUDIENCES = [
  {
    title: "Municipalities",
    href: `${LIVE}/municipalities/`,
    text: "Towns and cities meeting ADA Title II for their websites, portals, documents, and the vendor systems residents use.",
    icon: <><path d="M3 21h18M5 21V10l7-5 7 5v11" /><path d="M10 21v-6h4v6" /></>,
  },
  {
    title: "Schools and libraries",
    href: `${LIVE}/schools-libraries/`,
    text: "K-12 districts, public libraries, and colleges and universities, including learning systems and portals.",
    icon: <><path d="M22 10L12 5 2 10l10 5 10-5z" /><path d="M6 12v5c3 2 9 2 12 0v-5" /></>,
  },
  {
    title: "Agencies, nonprofits, and vendors",
    href: `${LIVE}/public-agencies-nonprofits-vendors/`,
    text: "Public agencies, and the NGOs and vendors whose products and services reach the public through them.",
    icon: <><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" /></>,
  },
  {
    title: "Regional partnerships",
    href: `${LIVE}/regional-partnerships/`,
    text: "Councils of governments and municipal leagues that bring accessibility work to their members as a group.",
    icon: <><circle cx="6" cy="8" r="2.5" /><circle cx="18" cy="8" r="2.5" /><circle cx="12" cy="16" r="2.5" /><path d="M8 9.5l3 4.5M16 9.5l-3 4.5" /></>,
  },
];

const AREAS = [
  ["Your digital assets", "The public-facing channels: website, payment and permitting portals, PDFs and documents, email newsletters, social media, and kiosks."],
  ["Your technology and tools", "The platforms staff depend on, like the content management system and the vendor systems for payments and permits."],
  ["Your people and process", "What staff know, your internal policies, and the day-to-day steps for creating and publishing content."],
];

const NEXT = [
  ["Strategic planning", "A phased plan with costs, timelines, and owners, so leaders can budget and departments can follow it.", <><path d="M4 19V5M4 19h16" /><path d="M8 15l4-4 3 3 5-6" /></>, PAGES.planning],
  ["In-depth audits", "Manual testing of your most important sites, portals, and documents against WCAG 2.1 and 2.2 AA, with a prioritized action plan.", <><circle cx="11" cy="11" r="7" /><path d="M20 20l-4-4" /></>],
  ["Document remediation", "Agendas, budgets, notices, and other documents brought to WCAG 2.1 AA, plus coaching for your staff and developers as they fix web content.", <><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" /><path d="M9 14l2 2 4-4" /></>],
  ["Training", "Live sessions for the staff who publish content, so new barriers don't get added.", <><path d="M3 5h18v11H3z" /><path d="M8 21h8M12 16v5" /></>],
  ["Governance and procurement", "Accessibility policy, plus vendor reviews and contract language before you sign.", <><path d="M12 3l8 4v5c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V7z" /><path d="M9 12l2 2 4-4" /></>],
  ["Ongoing support", "Continued advice, coaching, vendor reviews, retesting, and program management.", <><path d="M21 12a9 9 0 1 1-3-6.7" /><path d="M21 4v5h-5" /></>],
];

const WAYS = [
  ["You work with the founders", "You work directly with Daniel Filson and Jason Day."],
  ["Plain language", "We write plainly, so your team can act on what we find."],
  ["Priorities first", "We focus on the highest-priority work and won't recommend anything you don't need."],
  ["A practice, not a project", "The goal is to leave your team more capable than when we arrived."],
];

const FAQ = [
  ["Our IT vendor handles our website. Isn't accessibility their job?", "Your vendor is responsible for what it builds, but the ADA Title II obligation is yours. It covers everything you publish, including the PDFs, payment portals, and forms staff post every week."],
  ["We ran an accessibility scanner and it came back clean. Are we covered?", "Scanners miss the problems that most often lead to complaints, like keyboard traps, unclear link text, image-only PDFs, and forms a screen reader can't complete. Our assessment uses people who test the way real users navigate."],
  ["We're a small town. Are we really a target?", "Enforcement starts with complaints, and small towns get complaints too. What helps when one arrives is a good-faith effort already underway, so starting now matters at any size."],
  ["We don't have budget for this in the current cycle.", "The needs assessment scopes the work and gives you a cost estimate for a budget request. Next year's funding is set this year, so scoping now is what makes the request possible."],
];

export default function Services() {
  return (
    <div className="site">
      <SiteHeader current="services" />
      <main id="main">
        <PageHero
          crumb="Services"
          eyebrow="Services"
          title={<>Find your risk, fix what matters, <span className="site-accent">build the practice</span></>}
          lead="Done by practitioners, not automated scans. We test with assistive technology and won't recommend work you don't need."
        >
          <div className="site-actions">
            <Link href={SCHEDULE_15} className="site-btn site-btn-lg" data-variant="gold">Schedule a 15-minute conversation <Arrow /></Link>
            <Link href="#assessment" className="site-btn site-btn-lg" data-variant="outline">Where most start</Link>
          </div>
        </PageHero>

        {/* Audiences */}
        <section className="site-wrap site-section" aria-labelledby="who-h">
          <Eyebrow>Who we work with</Eyebrow>
          <h2 id="who-h" className="site-h2-left">Services shaped for the <span className="site-accent">public sector</span></h2>
          <ul className="site-cards site-cards-4">
            {AUDIENCES.map((a) => (
              <li key={a.title} className="site-card site-card-link">
                <span className="site-card-icon" data-tone="info"><Icon>{a.icon}</Icon></span>
                <h3><Link href={a.href} className="site-card-title">{a.title}</Link></h3>
                <p>{a.text}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* Needs assessment */}
        <section id="assessment" className="site-band site-band-navy" aria-labelledby="assess-h">
          <div className="site-wrap site-section site-assess">
            <div className="site-assess-copy">
              <Eyebrow onDark>Where most organizations start</Eyebrow>
              <h2 id="assess-h">The Digital Accessibility <span className="site-gold">Needs Assessment</span></h2>
              <p>A review of your digital channels, the technology you use, and your staff's processes and policies. It ends in one prioritized, plain-language report: what each asset looks like, the impact and risk, and what to do first.</p>
              <ul className="site-assess-facts">
                <li><strong>4 to 6</strong><span>weeks</span></li>
                <li><strong>1</strong><span>prioritized report</span></li>
              </ul>
              <Link href={SCHEDULE_15} className="site-btn" data-variant="gold">Talk to us about a needs assessment <Arrow /></Link>
              <p className="site-assess-more"><Link href={PAGES.assessment} className="site-on-dark-link">What a needs assessment covers</Link></p>
            </div>
            <ol className="site-areas">
              {AREAS.map(([title, text], i) => (
                <li key={title}>
                  <span className="site-area-num" aria-hidden="true">{i + 1}</span>
                  <div><h3>{title}</h3><p>{text}</p></div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* What comes next */}
        <section className="site-wrap site-section site-center" aria-labelledby="next-h">
          <Eyebrow>What the assessment leads to</Eyebrow>
          <h2 id="next-h">Take on the work <span className="site-accent">in the right order</span></h2>
          <p className="site-section-lead">Each of these can follow the assessment, in whatever order your report says matters most.</p>
          <ul className="site-cards site-cards-3">
            {NEXT.map(([title, text, icon, href], i) => (
              <li key={title} className="site-card">
                <span className="site-card-icon" data-tone={["info", "success", "warning"][i % 3]}><Icon>{icon}</Icon></span>
                <h3>{title}</h3>
                <p>{text}</p>
                {href && <p className="site-card-more"><Link href={href}>More about {title.toLowerCase()}</Link></p>}
              </li>
            ))}
          </ul>
        </section>

        {/* How we work */}
        <section className="site-subtle" aria-labelledby="how-h">
          <div className="site-wrap site-section">
            <Eyebrow>What working with us is like</Eyebrow>
            <h2 id="how-h" className="site-h2-left">Two practitioners, <span className="site-accent">working with you directly</span></h2>
            <ul className="site-ways">
              {WAYS.map(([title, text]) => (
                <li key={title}>
                  <span className="site-way-check" aria-hidden="true"><Icon size={18}><path d="M5 12l5 5 9-10" /></Icon></span>
                  <div><h3>{title}</h3><p>{text}</p></div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* FAQ */}
        <section className="site-wrap site-section site-faq" aria-labelledby="faq-h">
          <div className="site-faq-intro">
            <Eyebrow>Questions</Eyebrow>
            <h2 id="faq-h" className="site-h2-left">Questions we hear from towns</h2>
            <p>Have a different one? <Link href={SCHEDULE_15}>Ask us in a 15-minute call</Link>.</p>
          </div>
          <DisclosureGroup>
            {FAQ.map(([q, a]) => (
              <Disclosure key={q}>
                <Heading level={3}>
                  <Button slot="trigger">{q}</Button>
                </Heading>
                <DisclosurePanel><p>{a}</p></DisclosurePanel>
              </Disclosure>
            ))}
          </DisclosureGroup>
        </section>

        <CtaBand />
      </main>
      <SiteFooter />
    </div>
  );
}
