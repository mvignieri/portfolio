"use client";

import { useState, type PointerEvent } from "react";
import ProjectArt from "./ProjectArt";

export type CardProject = {
  id: string;
  title: string;
  client: string;
  period?: string;
  categories: ("ai" | "enterprise" | "product" | "web")[];
  featured?: boolean;
  personal?: boolean;
  summary: string;
  highlights: string[];
  stack: string[];
};

type Props = {
  projects: CardProject[];
  filters: { key: string; label: string }[];
  sideLabel: string;
  countLabel: string;
};

function onMove(e: PointerEvent<HTMLElement>) {
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width;
  const y = (e.clientY - r.top) / r.height;
  el.style.setProperty("--mx", `${x * 100}%`);
  el.style.setProperty("--my", `${y * 100}%`);
  el.style.setProperty("--rx", `${(0.5 - y) * 4}deg`);
  el.style.setProperty("--ry", `${(x - 0.5) * 5}deg`);
}

function onLeave(e: PointerEvent<HTMLElement>) {
  e.currentTarget.style.setProperty("--rx", "0deg");
  e.currentTarget.style.setProperty("--ry", "0deg");
}

export default function ProjectGrid({ projects, filters, sideLabel, countLabel }: Props) {
  const [active, setActive] = useState("all");
  const shown = active === "all" ? projects : projects.filter((p) => p.categories.includes(active as CardProject["categories"][number]));

  return (
    <div data-component="ProjectGrid">
      <div className="filters" role="toolbar" aria-label="Filter">
        {filters.map((f) => (
          <button
            key={f.key}
            type="button"
            className={`filter ${active === f.key ? "is-active" : ""}`}
            aria-pressed={active === f.key}
            onClick={() => setActive(f.key)}
          >
            {f.label}
          </button>
        ))}
        <span className="filters__count" aria-live="polite">
          {String(shown.length).padStart(2, "0")} {countLabel}
        </span>
      </div>

      <ul className="projects">
        {shown.map((p, i) => {
          const big = active === "all" && p.featured;
          return (
            <li
              key={p.id}
              className={`card ${big ? "card--featured" : ""}`}
              onPointerMove={onMove}
              onPointerLeave={onLeave}
              style={{ animationDelay: `${Math.min(i, 8) * 40}ms` }}
              data-component="ProjectCard"
            >
              {big ? (
                <div className="card__art">
                  <ProjectArt id={p.id} kind={p.categories[0]} />
                </div>
              ) : null}
              <div className="card__body">
                <div className="card__meta">
                  <span>{p.client}</span>
                  {p.period ? <span>{p.period}</span> : null}
                  {p.personal ? <span className="card__badge">{sideLabel}</span> : null}
                </div>
                <h3 className="card__title">{p.title}</h3>
                <p className="card__summary">{p.summary}</p>
                {big && p.highlights.length ? (
                  <ul className="card__highlights">
                    {p.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                ) : null}
                <ul className="card__stack" aria-label="Stack">
                  {p.stack.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
