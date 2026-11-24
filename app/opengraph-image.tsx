import { ImageResponse } from "next/og";
import { SITE } from "@/src/config/site";

export const alt =
  "Geona Labs — applied AI research, proven on the ground.";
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

const MARK_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none"><path d="M35.93 15.68A14.5 14.5 0 1 0 38.5 24L26.2 24" stroke="#eef4f0" stroke-width="3.8"/><path d="M10.37 19.04A14.5 14.5 0 0 1 19.04 10.37" stroke="#9FD0BB" stroke-width="3.8"/></svg>`;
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
          {/* eslint-disable-next-line @next/next/no-img-element */}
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
          <span>Local models for Australia&apos;s regulated industries</span>
          <span>Melbourne, Australia</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
