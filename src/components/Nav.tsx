"use client";

import { useEffect, useState, useSyncExternalStore } from "react";

const subscribeMode = (cb: () => void) => {
  window.addEventListener("modechange", cb);
  return () => window.removeEventListener("modechange", cb);
};
const getMode = () => document.documentElement.classList.contains("code-mode");

type Props = {
  lang: "it" | "en";
  links: { href: string; label: string }[];
  codeLabel: string;
  designLabel: string;
};

export default function Nav({ lang, links, codeLabel, designLabel }: Props) {
  const code = useSyncExternalStore(subscribeMode, getMode, () => false);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toggle = () => {
    const next = !code;
    document.documentElement.classList.toggle("code-mode", next);
    localStorage.setItem("mode", next ? "code" : "design");
    window.dispatchEvent(new Event("modechange"));
  };

  const other = lang === "it" ? "en" : "it";

  return (
    <header className={`nav ${scrolled ? "is-scrolled" : ""}`} data-component="Nav">
      <div className="nav__inner">
        <a href={`/${lang}`} className="nav__logo" aria-label="Mario Vignieri, home">
          <span className="nav__bracket">&lt;</span>MV<span className="nav__bracket"> /&gt;</span>
        </a>

        <nav className={`nav__links ${open ? "is-open" : ""}`} aria-label="Main">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
              {l.label}
            </a>
          ))}
        </nav>

        <div className="nav__tools">
          <button
            type="button"
            className={`mode-toggle ${code ? "is-code" : ""}`}
            onClick={toggle}
            aria-pressed={code}
            title={code ? designLabel : codeLabel}
          >
            <span className="mode-toggle__opt">Design</span>
            <span className="mode-toggle__opt">Code</span>
            <span className="mode-toggle__thumb" aria-hidden="true" />
            <span className="sr-only">{code ? designLabel : codeLabel}</span>
          </button>
          <a className="nav__lang" href={`/${other}`} hrefLang={other} lang={other}>
            {other.toUpperCase()}
          </a>
          <button
            type="button"
            className="nav__burger"
            aria-expanded={open}
            aria-label="Menu"
            onClick={() => setOpen((o) => !o)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  );
}
