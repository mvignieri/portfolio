"use client";

import { useEffect } from "react";

/**
 * Page-wide behaviours with no UI of their own:
 * reveal-on-scroll for [data-reveal], the saved Design/Code mode,
 * and a short note in the console for developers who open DevTools.
 */
export default function Effects({ lang }: { lang: "it" | "en" }) {
  useEffect(() => {
    if (localStorage.getItem("mode") === "code") {
      document.documentElement.classList.add("code-mode");
      window.dispatchEvent(new Event("modechange"));
    }

    const els = document.querySelectorAll<HTMLElement>("[data-reveal]");
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    els.forEach((el) => io.observe(el));

    const w = window as unknown as { __mvHello?: boolean };
    if (!w.__mvHello) {
      w.__mvHello = true;
      const msg =
        lang === "it"
          ? "Stai guardando il sorgente? Mi piace. Scrivimi: mariovignieridev@gmail.com"
          : "Reading the source? I like that. Write to me: mariovignieridev@gmail.com";
      console.log(
        "%c<MV />%c\n" + msg,
        "font:700 28px monospace;color:#ff5a36",
        "font:13px monospace;color:#7cf2c8",
      );
    }
    return () => io.disconnect();
  }, [lang]);

  return null;
}
