import { ImageResponse } from "next/og";
import { SITE } from "@/src/config/site";

export const alt =
  "Reddara Labs — applied AI research, proven on the ground.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// next/og renders without a stylesheet, so these mirror the tokens in app/globals.css.
const OG = {
  paper: "#eef4f0",
  accent: "#9fd0bb",
  muted: "#8c9791",
  from: "#122b22",
  mid: "#071410",
  base: "#050a08",
};

const MARK_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M16.34 11.81A2.5 2.5 0 0 1 18.47 8L24.5 8A9.5 9.5 0 0 1 24.5 27L18.5 27A3.5 3.5 0 0 0 15 30.5L15 40.5M22.59 21.97L16.34 11.81" stroke="#eef4f0" stroke-width="3"/><path d="M34 40.5L28.44 31.47" stroke="#9FD0BB" stroke-width="3"/></svg>`;
const MARK_SRC = `data:image/svg+xml,${encodeURIComponent(MARK_SVG)}`;

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background:
            `linear-gradient(152deg, ${OG.from} 0%, ${OG.mid} 42%, ${OG.base} 100%)`,
          padding: "70px 80px",
          color: OG.paper,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          {/* Satori only renders an inline SVG through <img>, never as a CSS background. */}
          <img src={MARK_SRC} width={58} height={58} alt="" />
          <div style={{ display: "flex", fontSize: 24, letterSpacing: "-0.01em" }}>
            {SITE.name}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              fontSize: 86,
              lineHeight: 1.02,
              letterSpacing: "-0.045em",
            }}
          >
            Applied AI research,
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 86,
              lineHeight: 1.02,
              letterSpacing: "-0.045em",
              color: OG.accent,
            }}
          >
            proven on the ground.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 22,
            color: OG.muted,
          }}
        >
          <span>Local AI research for Australia&apos;s regulated industries</span>
          <span>Melbourne, Australia</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
