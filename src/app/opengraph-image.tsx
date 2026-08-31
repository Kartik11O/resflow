import { ImageResponse } from "next/og";
import { BrandMark } from "@/lib/brand-asset";

export const runtime = "edge";
export const alt = "Resflow — Official Web Design, Wix & Next.js Studio";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: 80,
          background: "#0a0a0a",
          color: "#f0ebe3",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 760 }}>
          <div style={{ fontSize: 28, letterSpacing: "0.35em", color: "#71717a", textTransform: "uppercase" }}>
            resflow.in · Official Site
          </div>
          <div
            style={{
              marginTop: 24,
              fontSize: 96,
              fontWeight: 700,
              lineHeight: 0.9,
              textTransform: "uppercase",
            }}
          >
            Resflow
          </div>
          <div style={{ marginTop: 32, fontSize: 32, color: "#a1a1aa", maxWidth: 720, lineHeight: 1.4 }}>
            Web design, Wix websites, and Next.js development — SEO-ready sites worldwide.
          </div>
        </div>
        <div style={{ width: 260, height: 260, display: "flex" }}>
          <BrandMark size={260} />
        </div>
      </div>
    ),
    { ...size },
  );
}
