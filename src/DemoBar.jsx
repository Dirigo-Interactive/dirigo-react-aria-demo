import { useEffect, useState } from "react";
import { Label, Radio, RadioGroup } from "react-aria-components";

const KEY = "dirigo-demo-theme";

function readTheme() {
  try {
    return localStorage.getItem(KEY) || "system";
  } catch {
    return "system";
  }
}

/* Slim bar shared by both demo pages: switch pages and themes. The theme is kept in
   localStorage so it carries from one page to the other. */
export default function DemoBar({ current }) {
  const [theme, setTheme] = useState(readTheme);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "system") delete root.dataset.theme;
    else root.dataset.theme = theme;
    try {
      localStorage.setItem(KEY, theme);
    } catch {
      /* storage can be unavailable; the theme still applies to this page */
    }
  }, [theme]);

  const pages = [
    ["components", "./", "Components"],
    ["patterns", "./patterns.html", "Content patterns"],
    ["website", "./website.html", "Website, Idea B"],
  ];

  return (
    <aside className="demo-bar" aria-label="Demo controls">
      <div className="demo-bar-row">
        <nav aria-label="Demo pages">
          <ul>
            {pages.map(([id, href, label]) => (
              <li key={id}>
                <a href={href} aria-current={current === id ? "page" : undefined}>{label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <RadioGroup value={theme} onChange={setTheme} orientation="horizontal">
          <Label>Theme</Label>
          <div>
            <Radio value="system">Match system</Radio>
            <Radio value="light">Light</Radio>
            <Radio value="dark">Dark</Radio>
            <Radio value="high-contrast">High contrast</Radio>
          </div>
        </RadioGroup>
      </div>
    </aside>
  );
}
