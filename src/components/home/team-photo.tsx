import Image from "next/image";

function initials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export function TeamPhoto({
  name,
  image,
  sizes,
  hoverZoom,
}: {
  name: string;
  image?: string;
  sizes?: string;
  hoverZoom?: boolean;
}) {
  if (image) {
    return (
      <Image
        src={image}
        alt={name}
        fill
        sizes={sizes}
        className={`object-cover grayscale ${
          hoverZoom ? "transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0" : ""
        }`}
      />
    );
  }

  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center bg-zinc-900">
      <span className="font-display text-4xl leading-none text-zinc-600 sm:text-5xl">{initials(name)}</span>
      <span className="mt-3 rounded-full border border-zinc-800 px-3 py-1 text-[10px] uppercase tracking-[0.28em] text-zinc-500">
        Coming soon
      </span>
    </div>
  );
}
