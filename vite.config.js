import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { resolve } from "node:path";

// dirigo-tokens is a local sibling folder (file:../dirigo-tokens), so Vite needs to be
// allowed to serve files from it, including the Open Sans fonts base.css points at.
// Pages: the component showcase (index.html) and the Idea B website (website.html,
// services.html, contact.html, blog.html, needs-assessment.html, strategic-planning.html).
// patterns.html documents the content components.
export default defineConfig({
  base: "./",
  plugins: [react()],
  server: { fs: { allow: [".."] } },
  build: {
    rolldownOptions: {
      input: {
        main: resolve(import.meta.dirname, "index.html"),
        website: resolve(import.meta.dirname, "website.html"),
        services: resolve(import.meta.dirname, "services.html"),
        contact: resolve(import.meta.dirname, "contact.html"),
        blog: resolve(import.meta.dirname, "blog.html"),
        assessment: resolve(import.meta.dirname, "needs-assessment.html"),
        planning: resolve(import.meta.dirname, "strategic-planning.html"),
        patterns: resolve(import.meta.dirname, "patterns.html"),
      },
    },
  },
});
