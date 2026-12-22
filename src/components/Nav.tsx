"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

const subscribeMode = (cb: () => void) => {
  window.addEventListener("modechange", cb);
  return () => window.removeEventListener("modechange", cb);
};
const getMode = () => document.documentElement.classList.contains("code-mode");

type Props = {
  lang: "it" | "en";
  links: { href: string; label: string }[];
  /** Stable accessible name of the toggle; its state is given by aria-pressed. */
  modeLabel: string;
  /** Tooltip describing what the toggle does. */
  modeHint: string;
  menuLabel: string;
  navLabel: string;
};

export default function Nav({ lang, links, modeLabel, modeHint, menuLabel, navLabel }: Props) {
  const code = useSyncExternalStore(subscribeMode, getMode, () => false);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const burgerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Esc closes the mobile menu and gives focus back to the burger button.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        burgerRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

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

        <nav id="site-menu" className={`nav__links ${open ? "is-open" : ""}`} aria-label={navLabel}>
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
            title={modeHint}
          >
            <span className="mode-toggle__opt" aria-hidden="true">Design</span>
            <span className="mode-toggle__opt" aria-hidden="true">Code</span>
            <span className="mode-toggle__thumb" aria-hidden="true" />
            <span className="sr-only">{modeLabel}</span>
          </button>
          <a className="nav__lang" href={`/${other}`} hrefLang={other} lang={other}>
            {other.toUpperCase()}
          </a>
          <button
            ref={burgerRef}
            type="button"
            className="nav__burger"
            aria-expanded={open}
            aria-controls="site-menu"
            aria-label={menuLabel}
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
