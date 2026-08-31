import Image from "next/image";

type ResflowLogoProps = {
  variant?: "mark" | "full";
  className?: string;
  height?: number;
};

const logos = {
  mark: "/logo/resflow-mark-transparent.svg",
  full: "/logo/resflow-logo.svg",
} as const;

export function ResflowLogo({
  variant = "mark",
  className = "",
  height = 36,
}: ResflowLogoProps) {
  const width = variant === "full" ? Math.round(height * 4.375) : height;

  return (
    <Image
      src={logos[variant]}
      alt="Resflow"
      width={width}
      height={height}
      className={className}
      priority
    />
  );
}
