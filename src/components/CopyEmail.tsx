"use client";

import { useState } from "react";

type Props = { email: string; copy: string; copied: string; status: string };

export default function CopyEmail({ email, copy, copied, status }: Props) {
  const [done, setDone] = useState(false);
  return (
    <>
      <button
        type="button"
        className="copy-btn"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(email);
            setDone(true);
            setTimeout(() => setDone(false), 1800);
          } catch {
            window.location.href = `mailto:${email}`;
          }
        }}
      >
        {done ? copied : copy}
      </button>
      {/* Announced by screen readers (WCAG 4.1.3): the region exists from the start. */}
      <span className="sr-only" role="status">
        {done ? status : ""}
      </span>
    </>
  );
}
