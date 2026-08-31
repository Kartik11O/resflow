import { ImageResponse } from "next/og";
import { BrandMark } from "@/lib/brand-asset";

export const runtime = "edge";
export const alt = "Resflow — Web Design, Wix & Next.js Development Studio";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function TwitterImage() {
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
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 720 }}>
          <div
            style={{
              fontSize: 24,
              letterSpacing: "0.35em",
              color: "#71717a",
              textTransform: "uppercase",
            }}
          >
            resflow.in
          </div>
          <div
            style={{
              marginTop: 20,
              fontSize: 88,
              fontWeight: 700,
              lineHeight: 0.92,
              textTransform: "uppercase",
            }}
          >
            Resflow
          </div>
          <div style={{ marginTop: 28, fontSize: 30, color: "#a1a1aa", lineHeight: 1.45 }}>
            Web design, Wix websites, and Next.js development — SEO-ready sites worldwide.
          </div>
        </div>
        <div style={{ width: 220, height: 220, display: "flex" }}>
          <BrandMark size={220} />
        </div>
      </div>
    ),
    { ...size },
  );
}
