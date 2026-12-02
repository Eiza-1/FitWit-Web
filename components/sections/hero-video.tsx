"use client";

import { Pause, Play } from "lucide-react";
import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef, useState } from "react";
import { pickClip, videoAllowed, type Connection, type HeroClip } from "@/lib/hero-video";

/**
 * The poster is the hero's main image, so it paints first. After the page has loaded, one clip is
 * picked at random for this visit, unless videoAllowed says to keep the still frame.
 */
export function HeroVideo({
  poster,
  alt,
  clips,
  className,
  mediaClassName,
}: {
  poster: StaticImageData;
  alt: string;
  clips: readonly HeroClip[];
  className: string;
  mediaClassName: string;
}) {
  const video = useRef<HTMLVideoElement>(null);
  const [clip, setClip] = useState<HeroClip | null>(null);
  const [visible, setVisible] = useState(false);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const connection = (navigator as Navigator & { connection?: Connection }).connection;
    if (!videoAllowed(reducedMotion, connection)) return;
    const start = () => setClip(pickClip(clips, Math.random()));
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => window.removeEventListener("load", start);
  }, [clips]);

  // Driven by the visitor's intent, not node.paused: before autoplay starts the video reports
  // paused, and a quick click on "Pause" would otherwise start it.
  const toggle = () => {
    const node = video.current;
    if (!node) return;
    if (playing) {
      node.pause();
      setPlaying(false);
    } else {
      void node.play();
    }
  };

  return (
    <>
      <div className={className}>
        <Image
          src={poster}
          alt={alt}
          fill
          preload
          fetchPriority="high"
          quality={60}
          sizes="(min-width: 64rem) 56vw, 100vw"
          className={`hero-photo ${mediaClassName}`}
        />
        {clip && (
          <video
            ref={video}
            muted
            loop
            autoPlay
            playsInline
            preload="auto"
            aria-hidden="true"
            onCanPlay={() => setVisible(true)}
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            style={{ objectPosition: clip.position }}
            className={`absolute inset-0 size-full object-cover transition-opacity duration-700 ${visible ? "opacity-100" : "opacity-0"}`}
          >
            <source src={clip.webm} type="video/webm" />
            <source src={clip.mp4} type="video/mp4" />
          </video>
        )}
        <div className="absolute inset-0 bg-linear-to-t from-ink from-30% via-ink/80 via-58% to-transparent to-85% lg:hidden" />
      </div>
      {clip && (
        <button
          type="button"
          onClick={toggle}
          aria-label={playing ? "Pause background video" : "Play background video"}
          className="absolute right-4 bottom-4 z-10 grid size-11 place-items-center rounded-full border border-line bg-ink/70 text-fg transition-colors hover:border-fg"
        >
          {playing ? (
            <Pause className="size-4" aria-hidden="true" />
          ) : (
            <Play className="size-4" aria-hidden="true" />
          )}
        </button>
      )}
    </>
  );
}
