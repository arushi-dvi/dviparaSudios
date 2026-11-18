import { ImageResponse } from "next/og";
import { site } from "@/content/site";

// E14: one branded OG card for every page type. Colours are the Deep Teal +
// Coral tokens from globals.css (OG images can't read CSS variables).
export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

export function ogCard({ eyebrow, title }: { eyebrow: string; title: string }) {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 72,
        background: "#0f4c4a",
        color: "#f2f8f7",
        fontFamily: "sans-serif",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
        {/* Draft mark, option A "D monogram" (see components/layout/Logo.tsx) */}
        <svg width="54" height="54" viewBox="0 0 32 32">
          <rect x="5" y="4" width="8" height="24" rx="4" fill="#f2f8f7" />
          <path d="M15 4a12 12 0 0 1 0 24z" fill="#ff7a59" />
        </svg>
        <div style={{ fontSize: 34, fontWeight: 700 }}>{site.name}</div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        <div
          style={{
            fontSize: 26,
            fontWeight: 700,
            letterSpacing: 4,
            textTransform: "uppercase",
            color: "#b9d3d1",
          }}
        >
          {eyebrow}
        </div>
        <div
          style={{
            fontSize: title.length > 60 ? 56 : 68,
            fontWeight: 700,
            lineHeight: 1.1,
            maxWidth: 1000,
          }}
        >
          {title}
        </div>
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          fontSize: 26,
          color: "#b9d3d1",
        }}
      >
        <span>{site.tagline}</span>
        <span style={{ color: "#ff7a59", fontWeight: 700 }}>
          Powered by TroviqAI
        </span>
      </div>
    </div>,
    ogSize,
  );
}
