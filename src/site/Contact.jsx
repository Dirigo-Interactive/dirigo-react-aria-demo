import { Link } from "react-aria-components";
import ContactForm from "./ContactForm.jsx";
import { Arrow, EMAIL, Icon, LINKEDIN, PageHero, SCHEDULE_15, SiteFooter, SiteHeader } from "./Chrome.jsx";

/* Contact page. Scheduling happens on the live booking page (/schedule-intro); this page
   explains the call and offers the write-to-us form as the other path. */

export default function Contact() {
  return (
    <div className="site">
      <SiteHeader current="contact" />
      <main id="main">
        <PageHero
          crumb="Contact Us"
          eyebrow="Contact us"
          title={<>Let's make your organization <span className="site-accent">work for everyone</span></>}
          lead="We work by email and video call with public entities in any state. Book a short call, or write to us."
        />

        <div className="site-wrap site-section site-contact">
          <section className="site-panel site-panel-feature" aria-labelledby="call-h">
            <span className="site-card-icon" data-tone="warning"><Icon><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4" /></Icon></span>
            <h2 id="call-h">Schedule a 15‑minute conversation</h2>
            <p>Pick a time that works for you on our scheduling page. We'll meet by video call and talk through:</p>
            <ul className="site-checklist">
              <li>Your likely ADA Title II deadline</li>
              <li>A sensible first step</li>
              <li>What accessibility work looks like for your organization</li>
            </ul>
            <Link href={SCHEDULE_15} className="site-btn site-btn-lg site-btn-block" data-variant="gold">Choose a time <Arrow /></Link>
            <p className="site-panel-note">No obligation · Accessibility practitioners</p>

            <h3 className="site-panel-sub">Other ways to reach us</h3>
            <ul className="site-contact-list">
              <li>
                <span className="site-card-icon site-card-icon-sm" data-tone="info"><Icon size={18}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></Icon></span>
                <span><span className="site-contact-label">Email</span><Link href={`mailto:${EMAIL}`}>{EMAIL}</Link></span>
              </li>
              <li>
                <span className="site-card-icon site-card-icon-sm" data-tone="info"><Icon size={18}><rect x="3" y="3" width="18" height="18" rx="3" /><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7" /></Icon></span>
                <span><span className="site-contact-label">LinkedIn</span><Link href={LINKEDIN}>Dirigo Interactive on LinkedIn</Link></span>
              </li>
            </ul>
          </section>

          <section id="write" className="site-panel" aria-labelledby="write-h">
            <h2 id="write-h">Write to us</h2>
            <p>Tell us a little about your organization and what you're working on.</p>
            <ContactForm />
          </section>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
