"use client";

import { Pause, Play } from "lucide-react";
import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef, useState } from "react";

type Connection = { saveData?: boolean; effectiveType?: string };

const slowConnections = new Set(["slow-2g", "2g", "3g"]);

function videoAllowed() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  const connection = (navigator as Navigator & { connection?: Connection }).connection;
  if (connection?.saveData) return false;
  return !slowConnections.has(connection?.effectiveType ?? "");
}

/**
 * The poster is the hero's main image, so it paints first. The video is only added after the
 * page has loaded, and never for reduced motion, data saver or a slow connection.
 */
export function HeroVideo({
  poster,
  alt,
  sources,
  className,
  mediaClassName,
}: {
  poster: StaticImageData;
  alt: string;
  sources: { webm: string; mp4: string };
  className: string;
  mediaClassName: string;
}) {
  const video = useRef<HTMLVideoElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (!videoAllowed()) return;
    const start = () => setEnabled(true);
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => window.removeEventListener("load", start);
  }, []);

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
        {enabled && (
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
            className={`absolute inset-0 size-full transition-opacity duration-700 ${mediaClassName} ${visible ? "opacity-100" : "opacity-0"}`}
          >
            <source src={sources.webm} type="video/webm" />
            <source src={sources.mp4} type="video/mp4" />
          </video>
        )}
        <div className="absolute inset-0 bg-linear-to-t from-ink from-30% via-ink/80 via-58% to-transparent to-85% lg:hidden" />
      </div>
      {enabled && (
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
