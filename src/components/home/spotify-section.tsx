"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, useAnimationControls } from "framer-motion";
import { Pause, Play } from "lucide-react";
import { songs } from "@/lib/data";
import { fadeUp, scrollTransition, viewportOnce } from "@/lib/motion";
import { usePerformance } from "@/components/providers/performance-provider";
import { siteContainer } from "@/lib/responsive";

function SongCard({
  title,
  artist,
  image,
  url,
  index,
  staticMode,
}: {
  title: string;
  artist: string;
  image: string;
  url: string;
  index: number;
  staticMode?: boolean;
}) {
  const className = "group relative block w-full sm:w-44";

  const content = (
    <>
      <div className="relative aspect-square overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900 shadow-lg shadow-black/30">
        <Image
          src={image}
          alt={`${title} by ${artist}`}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-110"
          sizes="176px"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-80" />
        <div className="absolute inset-x-0 bottom-0 p-3">
          <p className="truncate text-[10px] uppercase tracking-wider text-zinc-400">{artist}</p>
          <p className="truncate text-sm font-medium text-white">{title}</p>
        </div>
        <div className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-[#1DB954]/90 text-black opacity-0 transition-opacity group-hover:opacity-100">
          <Play size={12} fill="currentColor" />
        </div>
      </div>
    </>
  );

  if (staticMode) {
    return (
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
        aria-label={`Listen to ${title} by ${artist} on Spotify`}
      >
        {content}
      </a>
    );
  }

  return (
    <motion.a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewportOnce}
      transition={{ ...scrollTransition, delay: index * 0.06 }}
      whileHover={{ y: -6 }}
      className={`${className} w-36 shrink-0`}
      aria-label={`Listen to ${title} by ${artist} on Spotify`}
    >
      {content}
    </motion.a>
  );
}

function NowPlayingBar({
  featured,
  paused,
  onToggle,
  staticMode,
}: {
  featured: (typeof songs)[0];
  paused: boolean;
  onToggle: () => void;
  staticMode?: boolean;
}) {
  return (
    <div className="flex items-center gap-4 rounded-2xl border border-zinc-800 bg-zinc-950/90 p-4 backdrop-blur-md sm:gap-5 sm:p-5">
      <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg sm:h-16 sm:w-16">
        <Image src={featured.image} alt={featured.title} fill className="object-cover" sizes="64px" />
        {!staticMode && (
          <motion.div
            animate={{ rotate: paused ? 0 : 360 }}
            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
            className="absolute -inset-1 rounded-lg border border-[#1DB954]/30"
          />
        )}
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            {!staticMode && (
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#1DB954] opacity-40" />
            )}
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#1DB954]" />
          </span>
          <p className="text-[10px] uppercase tracking-[0.35em] text-[#1DB954]">Now playing</p>
        </div>
        <p className="mt-1 truncate font-medium text-white">{featured.title}</p>
        <p className="truncate text-sm text-zinc-500">{featured.artist}</p>
      </div>

      <div className="hidden items-end gap-1 sm:flex">
        {[1, 2, 3, 4, 5].map((i) =>
          staticMode ? (
            <div key={i} className="h-3 w-1 rounded-full bg-[#1DB954]/70" style={{ height: 6 + i * 2 }} />
          ) : (
            <motion.div
              key={i}
              animate={paused ? { height: 6 } : { height: [6, 18 + i * 2, 8, 16, 6] }}
              transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.12 }}
              className="w-1 rounded-full bg-[#1DB954]/70"
            />
          ),
        )}
      </div>

      {!staticMode && (
        <button
          type="button"
          onClick={onToggle}
          aria-label={paused ? "Resume marquee" : "Pause marquee"}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-zinc-700 text-zinc-400 transition-colors hover:border-zinc-500 hover:text-white"
        >
          {paused ? <Play size={16} /> : <Pause size={16} />}
        </button>
      )}
    </div>
  );
}

export function SpotifySection() {
  const { isPhone } = usePerformance();
  const [paused, setPaused] = useState(false);
  const controls = useAnimationControls();
  const doubled = [...songs, ...songs];
  const featured = songs[0];

  useEffect(() => {
    if (isPhone) return;

    if (!paused) {
      controls.start({
        x: ["0%", "-50%"],
        transition: { repeat: Infinity, repeatType: "loop", duration: 36, ease: "linear" },
      });
    } else {
      controls.stop();
    }
  }, [paused, controls, isPhone]);

  return (
    <section id="tunes" className="relative border-t border-zinc-900 bg-[#060606]">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(29,185,84,0.06),transparent_55%)]" />

      <div className={`relative ${siteContainer} py-16 sm:py-20`}>
        {isPhone ? (
          <>
            <div className="mb-10">
              <p className="text-[10px] uppercase tracking-[0.45em] text-zinc-600">( Studio soundtrack )</p>
              <h2 className="font-display mt-3 text-4xl uppercase leading-none tracking-tight text-white">
                Swift Tunes
              </h2>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-zinc-500">
                What&apos;s on repeat while we design and build — tap any track for Spotify.
              </p>
            </div>

            <NowPlayingBar
              featured={featured}
              paused={paused}
              onToggle={() => setPaused((p) => !p)}
              staticMode
            />

            <div className="mt-8 grid grid-cols-2 gap-4">
              {songs.map((song, i) => (
                <SongCard key={song.title} {...song} index={i} staticMode />
              ))}
            </div>

            <p className="mt-8 text-center text-[10px] uppercase tracking-[0.35em] text-zinc-600">
              Good work deserves a good playlist
            </p>
          </>
        ) : (
          <>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={scrollTransition}
          className="mb-10 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between"
        >
          <div>
            <p className="text-[10px] uppercase tracking-[0.45em] text-zinc-600">( Studio soundtrack )</p>
            <h2 className="font-display mt-3 text-4xl uppercase leading-none tracking-tight text-white sm:text-6xl">
              Swift Tunes
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-zinc-500 sm:text-base">
              What&apos;s on repeat while we design and build — hover to pause, click any track for Spotify.
            </p>
          </div>

          <div className="w-full lg:max-w-md">
            <NowPlayingBar
              featured={featured}
              paused={paused}
              onToggle={() => setPaused((p) => !p)}
            />
          </div>
        </motion.div>

          <div
            className="relative -mx-6 overflow-hidden px-6 py-2 sm:-mx-0 sm:rounded-2xl sm:border sm:border-zinc-800/80 sm:bg-zinc-950/40 sm:px-0 sm:py-6"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-[#060606] to-transparent sm:w-20" />
            <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-[#060606] to-transparent sm:w-20" />

            <motion.div className="flex w-max gap-4 px-2 sm:gap-5 sm:px-6" animate={controls}>
              {doubled.map((song, i) => (
                <SongCard key={`${song.title}-${i}`} {...song} index={i % songs.length} />
              ))}
            </motion.div>
          </div>

        <motion.p
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          transition={scrollTransition}
          className="mt-8 text-center text-[10px] uppercase tracking-[0.35em] text-zinc-600"
        >
          Good work deserves a good playlist
        </motion.p>
          </>
        )}
      </div>
    </section>
  );
}
