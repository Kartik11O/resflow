/** Shared brand mark for favicon, app icons, and OG images (ImageResponse JSX). */

type BrandMarkProps = {
  size: number;
  variant?: "icon" | "full";
};

export function BrandMark({ size, variant = "icon" }: BrandMarkProps) {
  const pad = Math.round(size * 0.14);
  const markSize = Math.round(size * 0.42);

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        background: "#0a0a0a",
        color: "#f0ebe3",
        position: "relative",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: pad,
          border: `${Math.max(2, Math.round(size * 0.012))}px dashed rgba(161, 161, 170, 0.45)`,
          borderRadius: "50%",
        }}
      />

      <div
        style={{
          width: markSize,
          height: markSize,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: Math.round(markSize * 0.22),
          border: `${Math.max(2, Math.round(size * 0.014))}px solid rgba(240, 235, 227, 0.35)`,
          background: "linear-gradient(145deg, #141414 0%, #0a0a0a 100%)",
          boxShadow: "0 12px 40px rgba(0,0,0,0.45)",
        }}
      >
        <div
          style={{
            fontSize: Math.round(markSize * 0.58),
            fontWeight: 700,
            lineHeight: 1,
            letterSpacing: "-0.04em",
            fontFamily: "system-ui, sans-serif",
          }}
        >
          R
        </div>
      </div>

      {variant === "full" && (
        <div
          style={{
            marginTop: Math.round(size * 0.06),
            fontSize: Math.round(size * 0.09),
            letterSpacing: "0.35em",
            color: "#71717a",
            textTransform: "uppercase",
            fontFamily: "system-ui, sans-serif",
          }}
        >
          Resflow
        </div>
      )}
    </div>
  );
}
