"use client";

import { useRef, useState } from "react";
import useSWR from "swr";
import { dramaService } from "@/services/drama.service";
import { Episode } from "@/types/drama";
import Link from "next/link";
import { VideoPlayer } from "@/components/player/VideoPlayer";
import {
  ChevronLeft, ChevronRight, ArrowLeft,
  RefreshCw, Loader2
} from "lucide-react";

function getUrlExpiry(url: string): number | null {
  try {
    const u = new URL(url);
    const exp = u.searchParams.get("expires");
    return exp ? parseInt(exp, 10) * 1000 : null;
  } catch {
    return null;
  }
}

interface Props {
  dramaId: string;
  episodeIndex: number;
}

export default function WatchClient({ dramaId, episodeIndex }: Props) {
  const [showQualityMenu, setShowQualityMenu] = useState(false);

  const { data, error, isLoading, mutate } = useSWR(
    dramaId ? `drama-detail-${dramaId}` : null,
    () => dramaService.getDramaById(dramaId),
    {
      revalidateOnFocus: false,
      dedupingInterval: 60_000,
    }
  );

  const drama = data?.data?.drama;
  const allEpisodes: Episode[] = data?.data?.episodes || [];
  const currentEpisode = allEpisodes.find((e) => e.episode_index === episodeIndex) ?? null;

  const availableQualities = Object.keys(currentEpisode?.qualities || {});

  const activeVideoUrl = (() => {
    if (!currentEpisode) return "";
    if (availableQualities.length > 0 && currentEpisode.qualities?.[availableQualities[0]]) {
      return currentEpisode.qualities[availableQualities[0]];
    }
    return currentEpisode.video_url
      || (currentEpisode.qualities ? Object.values(currentEpisode.qualities)[0] : "")
      || "";
  })();

  const publishedEps = allEpisodes.filter((e) => e.status === "published");
  const currentIdx = publishedEps.findIndex((e) => e.episode_index === episodeIndex);
  const prevEp = publishedEps[currentIdx - 1];
  const nextEp = publishedEps[currentIdx + 1];

  const refreshTimerRef = useRef<NodeJS.Timeout | null>(null);
  if (activeVideoUrl && !refreshTimerRef.current) {
    const expiry = getUrlExpiry(activeVideoUrl);
    if (expiry) {
      const refreshAt = Math.max(0, expiry - Date.now() - 10 * 60 * 1000);
      refreshTimerRef.current = setTimeout(() => {
        mutate();
        refreshTimerRef.current = null;
      }, refreshAt);
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center space-y-4">
          <Loader2 className="w-12 h-12 text-primary animate-spin mx-auto" />
          <p className="text-white/60 text-sm">Memuat video...</p>
        </div>
      </div>
    );
  }

  if (error || !currentEpisode) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center text-center">
        <div>
          <p className="text-red-400 font-semibold text-xl mb-4">
            {error ? "Gagal memuat episode." : "Episode tidak ditemukan."}
          </p>
          <Link href={`/drama/${dramaId}`} className="text-primary underline">
            Kembali ke halaman drama
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col">
      <div className="w-full max-w-[1400px] mx-auto bg-black" style={{ aspectRatio: "16/9", maxHeight: "70vh" }}>
        {activeVideoUrl ? (
          <VideoPlayer
            key={activeVideoUrl}
            src={activeVideoUrl}
            qualities={currentEpisode.qualities || {}}
            poster={drama?.cover_url || undefined}
            subtitleUrl={currentEpisode.subtitle_url || undefined}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center flex-col gap-4 text-white/60 min-h-[300px]">
            <RefreshCw className="w-8 h-8 text-primary" />
            <p className="text-sm">Video belum tersedia untuk episode ini</p>
          </div>
        )}
      </div>

      <div className="bg-background border-b border-border px-3 py-2 sm:px-4 sm:py-3 flex flex-wrap items-center gap-2 sm:gap-3">
        <Link
          href={`/drama/${dramaId}`}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-muted hover:bg-muted/80 text-sm font-medium transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Detail Drama
        </Link>

        <div className="flex-1 min-w-0 truncate px-2">
          <span className="text-sm font-medium truncate">{drama?.title}</span>
          <span className="text-muted-foreground text-xs ml-2">{currentEpisode.episode_name}</span>
        </div>

        {prevEp && (
          <Link
            href={`/watch/${dramaId}/${prevEp.episode_index}`}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-muted hover:bg-muted/80 text-sm font-medium transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
            Ep {prevEp.episode_index}
          </Link>
        )}
        {nextEp && (
          <Link
            href={`/watch/${dramaId}/${nextEp.episode_index}`}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-primary text-primary-foreground hover:bg-primary/90 text-sm font-medium transition-colors"
          >
            Ep {nextEp.episode_index}
            <ChevronRight className="w-4 h-4" />
          </Link>
        )}
      </div>

      <div className="container py-6 space-y-4">
        <h2 className="font-semibold text-base">
          Pilih Episode
          <span className="ml-2 text-muted-foreground text-sm font-normal">
            ({publishedEps.length} tersedia)
          </span>
        </h2>
        <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-10 xl:grid-cols-12 gap-2">
          {publishedEps.map((ep) => {
            const isCurrent = ep.episode_index === episodeIndex;
            return (
              <Link
                key={ep.id}
                href={`/watch/${dramaId}/${ep.episode_index}`}
                className={`flex items-center justify-center h-11 sm:h-10 rounded-lg text-sm font-semibold transition-all ${
                  isCurrent
                    ? "bg-primary text-primary-foreground shadow-md shadow-primary/20 scale-105"
                    : "bg-muted hover:bg-primary/20 hover:text-primary text-muted-foreground"
                }`}
              >
                {ep.episode_index}
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
