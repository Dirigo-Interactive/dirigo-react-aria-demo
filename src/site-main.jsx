import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import "dirigo-tokens/dist/tokens.css";
import "dirigo-tokens/css/base.css";
import "dirigo-tokens/css/components.css";
import "./demo.css";
import "./website.css";

import Website from "./Website.jsx";
import Services from "./site/Services.jsx";
import Contact from "./site/Contact.jsx";
import Blog from "./site/Blog.jsx";

// Each website page is its own HTML file; <body data-page="..."> picks the page.
const PAGES = { home: Website, services: Services, contact: Contact, blog: Blog };
const Page = PAGES[document.body.dataset.page] || Website;

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Page />
  </StrictMode>
);
