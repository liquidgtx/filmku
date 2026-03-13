"use client";

import { useEffect, useRef } from "react";

interface PlyrTrack {
  kind: "subtitles" | "captions" | "descriptions" | "chapters" | "metadata";
  label: string;
  srclang: string;
  src: string;
  default?: boolean;
}

interface PlyrPlayerProps {
  src: string;
  qualities?: Record<string, string>;
  subtitles?: PlyrTrack[];
  poster?: string;
}

export function PlyrPlayer({ src, qualities = {}, subtitles = [], poster }: PlyrPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const playerRef = useRef<any>(null);

  useEffect(() => {
    if (!videoRef.current || typeof window === "undefined") return;

    let destroyed = false;

    // Dynamic import — only runs in browser, avoids SSR window errors
    import("plyr").then((PlyrModule) => {
      if (destroyed || !videoRef.current) return;

      // Load Plyr CSS dynamically
      if (!document.getElementById("plyr-css")) {
        const link = document.createElement("link");
        link.id = "plyr-css";
        link.rel = "stylesheet";
        link.href = "https://cdn.plyr.io/3.7.8/plyr.css";
        document.head.appendChild(link);
      }

      const Plyr = PlyrModule.default;

      const qualityEntries = Object.entries(qualities);
      const qualitySizes = qualityEntries
        .map(([label]) => parseInt(label))
        .filter(Boolean)
        .sort((a, b) => a - b);

      const sources: any[] = qualityEntries.length > 0
        ? qualityEntries.map(([label, url]) => ({
            src: url,
            type: "video/mp4",
            size: parseInt(label) || 0,
          }))
        : [{ src, type: "video/mp4" }];

      playerRef.current = new Plyr(videoRef.current!, {
        controls: [
          "play-large", "rewind", "play", "fast-forward",
          "progress", "current-time", "duration",
          "mute", "volume", "captions", "settings", "fullscreen",
        ],
        settings: ["captions", "quality", "speed"],
        quality: {
          default: qualitySizes[0] || 480,
          options: qualitySizes.length > 0 ? qualitySizes : [480],
          forced: true,
          onChange: () => {},
        },
        speed: { selected: 1, options: [0.5, 0.75, 1, 1.25, 1.5, 2] },
        captions: { active: subtitles.length > 0, language: "auto", update: true },
        tooltips: { controls: true, seek: true },
        autoplay: true,
      });

      playerRef.current.source = {
        type: "video",
        sources,
        tracks: subtitles.map((s) => ({
          kind: s.kind,
          label: s.label,
          srclang: s.srclang,
          src: s.src,
          default: s.default,
        })),
        ...(poster ? { poster } : {}),
      };
    });

    return () => {
      destroyed = true;
      playerRef.current?.destroy();
      playerRef.current = null;
    };
  }, [src]); // Re-init only when src changes

  return (
    <div className="w-full h-full bg-black">
      <video
        ref={videoRef}
        className="w-full h-full"
        playsInline
        crossOrigin="anonymous"
      />
    </div>
  );
}
