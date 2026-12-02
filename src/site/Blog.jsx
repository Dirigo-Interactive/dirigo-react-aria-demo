import { useMemo, useState } from "react";
import { Button, Input, Label, Link, SearchField } from "react-aria-components";
import { CtaBand, PageHero, SiteFooter, SiteHeader, LIVE } from "./Chrome.jsx";

/* Blog index. Posts are the real posts on dirigointeractive.com/blog, newest first, and
   link to the live articles. Summaries are short paraphrases, not excerpts. */

const POSTS = [
  {
    title: "Dirigo Interactive is now a preferred partner of the Maine Municipal Association",
    date: "2026-10-14",
    href: `${LIVE}/2026/10/14/dirigo-interactive-is-now-a-preferred-partner-of-the-maine-municipal-association/`,
    summary: "Member towns of the Maine Municipal Association can now work with us at member pricing.",
  },
  {
    title: "The World Works Better With Us: What Inclusive Design Actually Means.",
    date: "2026-07-13",
    href: `${LIVE}/2026/07/13/inclusive-design-disability-pride-month/`,
    summary: "Disability often comes from how things are designed, and removing a barrier for one group helps people with temporary or situational needs too.",
  },
  {
    title: "Your Vendor's Software. Your Responsibility.",
    date: "2026-07-08",
    href: `${LIVE}/2026/07/08/your-vendors-software-your-responsibility/`,
    summary: "A municipality stays responsible for the vendor systems residents use. Steps for procurement and contract oversight.",
  },
  {
    title: "Digital accessibility for municipalities: five areas that are easy to overlook",
    date: "2026-06-24",
    href: `${LIVE}/2026/06/24/digital-accessibility-municipalities-overlooked-areas/`,
    summary: "What Title II means for towns, and five areas that often get missed, including documents, vendor tools, and social media.",
  },
  {
    title: "The DOJ Just Gave Municipalities Another Year on ADA Title II. Here's How to Spend It",
    date: "2026-06-16",
    href: `${LIVE}/2026/06/16/the-doj-just-gave-municipalities-another-year-on-ada-title-ii-heres-how-to-spend-it/`,
    summary: "The one-year extension of the Title II compliance dates, and why the extra time is for preparing, not waiting.",
  },
  {
    title: "ADA Title II for towns and cities: what municipalities need to know now",
    date: "2026-04-01",
    href: `${LIVE}/2026/04/01/ada-title-ii-for-towns-and-cities-what-municipalities-need-to-know-now/`,
    summary: "An overview of the web and mobile app standard, the compliance dates, and why the work reaches past your main website.",
  },
];

const fmt = new Intl.DateTimeFormat("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });

function PostCard({ post, featured, headingLevel = "h3" }) {
  const H = headingLevel;
  return (
    <article className={featured ? "site-post site-post-featured" : "site-post"}>
      <div className="site-post-art" aria-hidden="true" />
      <div className="site-post-body">
        <p className="site-post-meta">
          <time dateTime={post.date}>{fmt.format(new Date(post.date))}</time>
          <span aria-hidden="true"> · </span>Daniel Filson
        </p>
        <H className="site-post-title"><Link href={post.href} className="site-post-link">{post.title}</Link></H>
        <p>{post.summary}</p>
      </div>
    </article>
  );
}

export default function Blog() {
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();
  const results = useMemo(
    () => (q ? POSTS.filter((p) => `${p.title} ${p.summary}`.toLowerCase().includes(q)) : POSTS),
    [q]
  );
  const [first, ...rest] = POSTS;

  return (
    <div className="site">
      <SiteHeader current="blog" />
      <main id="main">
        <PageHero
          crumb="Blog"
          eyebrow="Blog"
          title={<>Notes on accessibility for <span className="site-accent">the public sector</span></>}
          lead="Plain-language posts on ADA Title II, vendors and procurement, and building an accessibility practice."
        />

        <section className="site-wrap site-section site-blog" aria-labelledby="posts-h">
          <div className="site-blog-bar">
            <h2 id="posts-h">{q ? "Search results" : "All posts"}</h2>
            <SearchField value={query} onChange={setQuery} className="react-aria-SearchField site-blog-search">
              <Label>Search posts</Label>
              <Input placeholder="vendor, Title II, MMA" />
              <Button aria-label="Clear search">✕</Button>
            </SearchField>
          </div>
          <p className="site-blog-count" role="status">
            {q ? `${results.length} of ${POSTS.length} posts match "${query.trim()}"` : `${POSTS.length} posts, newest first`}
          </p>

          {q ? (
            results.length ? (
              <div className="site-posts">
                {results.map((p) => <PostCard key={p.href} post={p} />)}
              </div>
            ) : (
              <div className="site-empty">
                <p><strong>No posts match that search.</strong> Try a shorter word, or <Button className="site-text-btn" onPress={() => setQuery("")}>show all posts</Button>.</p>
              </div>
            )
          ) : (
            <>
              <PostCard post={first} featured />
              <div className="site-posts">
                {rest.map((p) => <PostCard key={p.href} post={p} />)}
              </div>
            </>
          )}
        </section>

        <CtaBand />
      </main>
      <SiteFooter />
    </div>
  );
}
