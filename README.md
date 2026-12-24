# Dirigo React Aria demo

Pages built with React Aria Components and `dirigo-tokens`, with a bar at the top for
switching pages and themes (light, dark, high contrast or match system):

* **Components** (`index.html`): every component the tokens style, plus a compact density
  switch. Use it to review the tokens, try components with a keyboard and screen reader, and
  spot styling gaps before they reach pdffer.
* **Content patterns** (`patterns.html`): cards, sections and other building blocks for
  service pages, with guidance and code for each. It also maps the content on the live needs
  assessment and strategic planning pages to the component that handles it.
* **Website, Idea B**: the Lighthouse direction for dirigointeractive.com, rebuilt with
  React Aria and the tokens. Six pages that link to each other:
  * `website.html`: home page, from the approved mockup
  * `services.html`: who we work with, the needs assessment, what follows it, how we work,
    and an FAQ (React Aria Disclosure)
  * `needs-assessment.html` and `strategic-planning.html`: the live service pages, rebuilt
    with the content components and their current copy. Their pictures load from the live site.
  * `contact.html`: the 15-minute call (links to the live booking page) and a "Write to
    us" form. The form is a demo and sends nothing.
  * `blog.html`: the real posts from dirigointeractive.com/blog with a search filter,
    linking to the live articles

  Copy comes from the mockup and the live site. Links to pages this demo doesn't build
  (About, Speaking and Events, audience pages, legal) go to the live site.

## Run it

This repo expects `dirigo-tokens` to sit next to it:

```
GitHub/
  dirigo-tokens/
  dirigo-react-aria-demo/
```

```bash
npm install
npm run dev        # http://localhost:5173, then use the bar at the top
```

`npm run build` writes a static site to `dist/`, and `npm run preview` serves it.

## Share it on GitHub Pages

`.github/workflows/pages.yml` builds the demo with the latest `dirigo-tokens` and publishes it
whenever `main` changes. To set it up once, go to Settings > Pages and set Source to
**GitHub Actions**. After a change in `dirigo-tokens` alone, run the workflow by hand from the
Actions tab.

The published site is public unless the organization's GitHub plan supports private Pages. Its
pages ask search engines not to index them.

## Working with the tokens

Changes in `dirigo-tokens` show up here as soon as you rebuild that repo
(`npm run build` there), because the dependency is a link to the sibling folder
(`"dirigo-tokens": "file:../dirigo-tokens"`). To use the GitHub repo instead, change it to
`"dirigo-tokens": "github:Dirigo-Interactive/dirigo-tokens"`.

## What's on the page

Buttons and links, text fields (text, text area, number, search), select and combo box,
checkboxes, radios and switches, menu, dialog and tooltip, tabs, a selectable table,
progress bar and meter, notices and badges, the pdffer page overlays with search hits and
the two-tone focus ring, and a swatch list of the semantic color tokens.

## Files

| Path | What it is |
|---|---|
| `src/main.jsx` | Loads the token CSS (`dist/tokens.css`, `css/base.css`, `css/components.css`) and the app. The website and patterns pages also load `css/content.css` |
| `src/App.jsx` | The showcase, plus small wrappers (`DiCheckbox`, `DiSwitch`) that add the inner markup the Dirigo CSS expects |
| `src/demo.css` | Layout for the components page and the shared demo bar |
| `src/DemoBar.jsx` | Page links and theme switcher shared by both pages; remembers the theme |
| `src/site-main.jsx` | Entry for every website page; `<body data-page>` picks the page |
| `src/Website.jsx` | Website home page |
| `src/site/Chrome.jsx` | Shared header, footer, page hero and call-to-action band |
| `src/site/Services.jsx`, `Contact.jsx`, `Blog.jsx`, `ContactForm.jsx` | Inner pages and the contact form |
| `src/ui/` | Content components (`Layout.jsx`, `Cards.jsx`, `Content.jsx`); their styles are in `dirigo-tokens/css/content.css` |
| `src/Patterns.jsx` | The content patterns page |
| `src/site/NeedsAssessment.jsx`, `StrategicPlanning.jsx` | Service pages built from `src/ui/` |
| `src/website.css` | Website styles, all from Dirigo tokens |

## Checked

* Builds with Vite, no console errors
* axe (WCAG 2.0, 2.1, 2.2 A and AA rules, plus best practices): no violations on any
  page in light, dark or high contrast
* Contact form: errors appear on submit, focus moves to the first one, and each clears as
  soon as the field is fixed
* FAQ opens and closes from the keyboard; blog search announces the result count
* Narrow screens: the menu replaces the nav, and no page scrolls sideways at 375px
* Keyboard: select, menu and dialog open with Enter, move with arrows, close with Escape,
  and return focus to their trigger

Automated checks don't replace testing with NVDA, JAWS, VoiceOver and TalkBack, 200% zoom
and Windows High Contrast.
