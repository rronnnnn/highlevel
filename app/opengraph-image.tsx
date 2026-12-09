import { ImageResponse } from "next/og";

export const alt = "High Level — digital studio in Skopje, North Macedonia";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#000",
          color: "#fff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 34, fontWeight: 700, letterSpacing: -1 }}>
          High Level
        </div>
        <div
          style={{
            fontSize: 92,
            fontWeight: 800,
            lineHeight: 1,
            letterSpacing: -4,
            maxWidth: 1000,
            backgroundImage: "linear-gradient(90deg, #fff, rgba(255,255,255,0.45))",
            backgroundClip: "text",
            color: "transparent",
          }}
        >
          This is what digital looks like.
        </div>
        <div style={{ fontSize: 28, color: "rgba(255,255,255,0.6)" }}>
          Websites · Apps · AI automation · Branding — highlevel.mk
        </div>
      </div>
    ),
    size,
  );
}
