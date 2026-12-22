"use client";

import { useEffect, useRef } from "react";

const GLYPHS = "{}[]()<>/=;:+-*01.#$&|!?";
const CELL = 22;

/**
 * Hero background: a grid of code glyphs. Near the pointer they turn into
 * halftone dots (code → design); away from it a slow wave keeps them alive.
 */
export default function GlyphField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const styles = getComputedStyle(document.documentElement);
    const ink = styles.getPropertyValue("--glyph").trim() || "#3a3d44";
    const accent = styles.getPropertyValue("--accent").trim() || "#ff5a36";
    const mint = styles.getPropertyValue("--mint").trim() || "#7cf2c8";
    const mono = styles.getPropertyValue("--font-mono").trim() || "monospace";

    let w = 0;
    let h = 0;
    let cols = 0;
    let rows = 0;
    let chars: string[] = [];
    let raf = 0;
    let visible = true;

    // Pointer, eased so the field follows smoothly.
    const target = { x: -9999, y: -9999, active: false };
    const pos = { x: -9999, y: -9999, strength: 0 };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = rect.width;
      h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Math.ceil(w / CELL) + 1;
      rows = Math.ceil(h / CELL) + 1;
      chars = Array.from({ length: cols * rows }, () => GLYPHS[(Math.random() * GLYPHS.length) | 0]);
      if (reduced) draw(0);
    };

    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      ctx.font = `12px ${mono}`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      pos.x += (target.x - pos.x) * 0.12;
      pos.y += (target.y - pos.y) * 0.12;
      pos.strength += ((target.active ? 1 : 0) - pos.strength) * 0.06;

      const radius = Math.min(190, Math.max(130, w * 0.12));
      const r2 = radius * radius;
      const time = t * 0.00035;

      for (let j = 0; j < rows; j++) {
        for (let i = 0; i < cols; i++) {
          const x = i * CELL + CELL / 2;
          const y = j * CELL + CELL / 2;
          const dx = x - pos.x;
          const dy = y - pos.y;
          const near = Math.exp(-(dx * dx + dy * dy) / r2) * pos.strength;
          const wave = (Math.sin(i * 0.22 + time * 3) + Math.cos(j * 0.28 - time * 2)) * 0.25 + 0.5;

          if (near > 0.22) {
            // Halftone dot: the "design" side.
            const size = near * CELL * 0.34;
            ctx.globalAlpha = Math.min(0.85, 0.2 + near * 0.8);
            ctx.fillStyle = near > 0.55 ? accent : mint;
            ctx.beginPath();
            ctx.arc(x, y, size, 0, Math.PI * 2);
            ctx.fill();
          } else {
            ctx.globalAlpha = 0.18 + wave * 0.32 + near * 2;
            ctx.fillStyle = ink;
            ctx.fillText(chars[j * cols + i], x, y);
          }
        }
      }
      ctx.globalAlpha = 1;
    };

    const loop = (t: number) => {
      if (visible) draw(t);
      // Occasionally swap a few glyphs so the "code" keeps changing.
      if (Math.random() < 0.5 && chars.length) {
        chars[(Math.random() * chars.length) | 0] = GLYPHS[(Math.random() * GLYPHS.length) | 0];
      }
      raf = requestAnimationFrame(loop);
    };

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      target.x = e.clientX - rect.left;
      target.y = e.clientY - rect.top;
      target.active = target.y >= 0 && target.y <= rect.height;
    };
    const onLeave = () => {
      target.active = false;
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    io.observe(canvas);

    if (!reduced) {
      window.addEventListener("pointermove", onMove, { passive: true });
      document.addEventListener("pointerleave", onLeave);
      raf = requestAnimationFrame(loop);
    }

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <canvas ref={canvasRef} className="glyph-field" aria-hidden="true" />;
}
