import { ImageResponse } from "next/og";

export const alt = "Mario Vignieri — Tech Lead · Senior Full-Stack & AI Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return [{ lang: "it" }, { lang: "en" }];
}

const GLYPHS = "{}[]<>/=;:+-*01";

export default async function Image({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const line =
    lang === "en"
      ? "I lead teams. I write code. I ship AI to production."
      : "Guido team. Scrivo codice. Porto l'AI in produzione.";

  // Deterministic glyph strip for the background texture.
  const rows = Array.from({ length: 14 }, (_, r) =>
    Array.from({ length: 52 }, (_, c) => GLYPHS[(r * 7 + c * 13 + r * c) % GLYPHS.length]).join(" "),
  );

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0c0d0f",
          color: "#ece8e1",
          padding: "64px 72px",
          position: "relative",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            padding: "20px",
            color: "#2a2e35",
            fontSize: 22,
            lineHeight: 1.95,
            fontFamily: "monospace",
          }}
        >
          {rows.map((r, i) => (
            <div key={i} style={{ display: "flex" }}>{r}</div>
          ))}
        </div>
        <div style={{ display: "flex", fontSize: 30, fontFamily: "monospace", fontWeight: 700 }}>
          <span style={{ color: "#ff5a36" }}>&lt;</span>MV<span style={{ color: "#ff5a36" }}>&nbsp;/&gt;</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 112, fontWeight: 800, letterSpacing: -5, lineHeight: 0.95 }}>Mario Vignieri</div>
          <div style={{ marginTop: 26, fontSize: 26, color: "#ff5a36", letterSpacing: 2, fontFamily: "monospace" }}>
            TECH LEAD · SENIOR FULL-STACK & AI ENGINEER
          </div>
          <div style={{ marginTop: 18, fontSize: 38, color: "#7cf2c8" }}>{line}</div>
        </div>
      </div>
    ),
    size,
  );
}
