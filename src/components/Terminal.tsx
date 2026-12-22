"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";

export type TerminalData = {
  lang: "it" | "en";
  whoami: string;
  skills: { group: string; items: string[] }[];
  experience: { period: string; role: string; company: string }[];
  projects: string[];
  email: string;
  linkedin: string;
  cv: string;
};

type Line = { kind: "in" | "out" | "accent" | "link"; text: string; href?: string };

const T = {
  it: {
    welcome: "mario@portfolio — scrivi help per l'elenco dei comandi",
    help: [
      "whoami       chi sono, in una riga",
      "skills       lo stack, per area",
      "experience   dove ho lavorato",
      "projects     progetti in evidenza",
      "contact      come raggiungermi",
      "cv           scarica il CV",
      "clear        pulisci lo schermo",
    ],
    notFound: (c: string) => `comando non trovato: ${c}. Prova help.`,
    hire: "Permesso concesso. Ti aspetto nella mia casella email:",
    sudo: "Nice try. Ma per assumermi basta un'email.",
    cvOpen: "Apro il CV…",
    placeholder: "scrivi un comando",
  },
  en: {
    welcome: "mario@portfolio — type help to list the commands",
    help: [
      "whoami       who I am, in one line",
      "skills       the stack, by area",
      "experience   where I've worked",
      "projects     selected projects",
      "contact      how to reach me",
      "cv           download my CV",
      "clear        clear the screen",
    ],
    notFound: (c: string) => `command not found: ${c}. Try help.`,
    hire: "Permission granted. My inbox is waiting:",
    sudo: "Nice try. To hire me, an email is enough.",
    cvOpen: "Opening the CV…",
    placeholder: "type a command",
  },
};

export default function Terminal({ data }: { data: TerminalData }) {
  const t = T[data.lang];
  const [lines, setLines] = useState<Line[]>([{ kind: "accent", text: t.welcome }]);
  const [value, setValue] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [hIndex, setHIndex] = useState(-1);
  const bodyRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    bodyRef.current?.scrollTo({ top: bodyRef.current.scrollHeight });
  }, [lines]);

  const run = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    const out: Line[] = [{ kind: "in", text: raw }];
    const say = (text: string, kind: Line["kind"] = "out", href?: string) => out.push({ kind, text, href });

    switch (cmd) {
      case "":
        break;
      case "help":
      case "ls":
        t.help.forEach((h) => say(h));
        break;
      case "whoami":
        say(data.whoami);
        break;
      case "skills":
      case "stack":
        data.skills.forEach((s) => say(`${s.group.padEnd(24, " ")}${s.items.join(", ")}`));
        break;
      case "experience":
        data.experience.forEach((e) => say(`${e.period.padEnd(20, " ")}${e.role} @ ${e.company}`));
        break;
      case "projects":
        data.projects.forEach((p, i) => say(`${String(i + 1).padStart(2, "0")}  ${p}`));
        break;
      case "contact":
        say(data.email, "link", `mailto:${data.email}`);
        say("LinkedIn", "link", data.linkedin);
        break;
      case "cv":
        say(t.cvOpen);
        window.open(data.cv, "_blank", "noopener");
        break;
      case "clear":
        setLines([]);
        return;
      case "sudo hire mario":
      case "hire mario":
      case "sudo hire-mario":
        say(t.hire, "accent");
        say(data.email, "link", `mailto:${data.email}`);
        break;
      default:
        if (cmd.startsWith("sudo")) say(t.sudo, "accent");
        else say(t.notFound(cmd));
    }
    setLines((prev) => [...prev, ...out]);
  };

  const onKey = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      run(value);
      if (value.trim()) setHistory((h) => [value, ...h]);
      setValue("");
      setHIndex(-1);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      const i = Math.min(hIndex + 1, history.length - 1);
      if (history[i] !== undefined) {
        setHIndex(i);
        setValue(history[i]);
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      const i = hIndex - 1;
      setHIndex(Math.max(i, -1));
      setValue(i >= 0 ? history[i] : "");
    }
  };

  return (
    <div className="terminal" data-component="Terminal" onClick={() => inputRef.current?.focus()}>
      <div className="terminal__bar">
        <span className="terminal__dot" />
        <span className="terminal__dot" />
        <span className="terminal__dot" />
        <span className="terminal__title">~/mario — zsh</span>
      </div>
      <div className="terminal__body" ref={bodyRef} role="log" aria-live="polite">
        {lines.map((l, i) =>
          l.kind === "link" ? (
            <a key={i} className="terminal__line is-link" href={l.href} target="_blank" rel="noopener noreferrer">
              → {l.text}
            </a>
          ) : (
            <div key={i} className={`terminal__line is-${l.kind}`}>
              {l.kind === "in" ? <span className="terminal__prompt">❯ </span> : null}
              {l.text}
            </div>
          ),
        )}
        <label className="terminal__input">
          <span className="terminal__prompt">❯ </span>
          <input
            ref={inputRef}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={onKey}
            spellCheck={false}
            autoComplete="off"
            autoCapitalize="off"
            aria-label={t.placeholder}
            placeholder={t.placeholder}
          />
        </label>
      </div>
    </div>
  );
}
