"use client";

import { useEffect, useState } from "react";
import { dramaService } from "@/services/drama.service";
import { Episode } from "@/types/drama";
import Image from "next/image";
import Link from "next/link";
import { Play, Film, Clock, BookOpen, Lock, ArrowLeft } from "lucide-react";

interface Props {
  id: string;
}

export default function DramaDetailClient({ id }: Props) {
  const [drama, setDrama] = useState<any>(null);
  const [episodes, setEpisodes] = useState<Episode[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    setIsLoading(true);
    dramaService
      .getDramaById(id)
      .then((res) => {
        setDrama(res.data?.drama);
        setEpisodes(res.data?.episodes || []);
      })
      .catch((e) => {
        console.error(e);
        setError("Gagal memuat data drama.");
      })
      .finally(() => setIsLoading(false));
  }, [id]);

  if (isLoading) {
    return (
      <div className="min-h-screen">
        <div className="w-full h-[45vh] bg-muted animate-pulse" />
        <div className="container py-8 space-y-6">
          <div className="h-10 bg-muted animate-pulse rounded-xl w-1/2" />
          <div className="h-4 bg-muted animate-pulse rounded-xl w-full" />
          <div className="h-4 bg-muted animate-pulse rounded-xl w-3/4" />
          <div className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-6 lg:grid-cols-8 xl:grid-cols-10 gap-3 mt-8">
            {[...Array(20)].map((_, i) => (
              <div key={i} className="h-12 bg-muted animate-pulse rounded-xl" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (error || !drama) {
    return (
      <div className="container py-24 text-center space-y-4">
        <p className="text-destructive font-semibold text-xl">⚠️ {error || "Drama tidak ditemukan."}</p>
        <Link href="/" className="text-primary underline">Kembali ke beranda</Link>
      </div>
    );
  }

  const publishedEpisodes = episodes.filter((ep) => ep.status === "published");
  const comingSoonEpisodes = episodes.filter((ep) => ep.status === "coming_soon");

  return (
    <div className="min-h-screen pb-16">
      {/* Hero Banner */}
      <div className="relative w-full h-[40vh] sm:h-[45vh] md:h-[50vh] min-h-[250px] sm:min-h-[300px] md:min-h-[350px] max-h-[550px] overflow-hidden">
        {drama.cover_url ? (
          <Image
            src={drama.cover_url}
            alt={drama.title}
            fill
            priority
            sizes="100vw"
            quality={75}
            className="object-cover"
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-background/20 to-transparent" />

        <div className="absolute top-4 left-4 z-10">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-background/30 backdrop-blur-md hover:bg-background/60 text-foreground text-sm font-medium transition-all"
          >
            <ArrowLeft className="w-4 h-4" />
            Kembali
          </Link>
        </div>
      </div>

      {/* Main Content */}
      <div className="container -mt-16 sm:-mt-20 md:-mt-28 relative z-10 space-y-6 sm:space-y-8">
        <div className="flex flex-col md:flex-row gap-8">
          <div className="w-48 shrink-0 rounded-2xl overflow-hidden shadow-2xl hidden md:block border border-white/10">
            {drama.cover_url ? (
              <Image
                src={drama.cover_url}
                alt={drama.title}
                width={192}
                height={288}
                quality={70}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-48 h-72 bg-muted flex items-center justify-center">
                <span className="text-muted-foreground text-xs">No Cover</span>
              </div>
            )}
          </div>

          <div className="flex-1 space-y-4 pt-4 md:pt-20">
            <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-extrabold tracking-tight leading-tight">
              {drama.title}
            </h1>

            <div className="flex flex-wrap gap-2">
              {drama.provider_name && (
                <span className="px-3 py-1 bg-primary/10 text-primary text-xs font-semibold rounded-full border border-primary/20">
                  {drama.provider_name}
                </span>
              )}
              {drama.language && (
                <span className="px-3 py-1 bg-secondary/50 text-secondary-foreground text-xs font-semibold rounded-full">
                  🌐 {drama.language}
                </span>
              )}
              {drama.is_dubbed && (
                <span className="px-3 py-1 bg-accent/20 text-accent-foreground text-xs font-semibold rounded-full">
                  🎙 Dubbing
                </span>
              )}
              <span className="px-3 py-1 bg-muted text-muted-foreground text-xs font-semibold rounded-full flex items-center gap-1">
                <BookOpen className="w-3 h-3" />
                {drama.chapter_count} Episode
              </span>
              <span className="px-3 py-1 bg-muted text-muted-foreground text-xs font-semibold rounded-full flex items-center gap-1">
                <Film className="w-3 h-3" />
                {publishedEpisodes.length} Tersedia
              </span>
            </div>

            <p className="text-muted-foreground leading-relaxed max-w-2xl">
              {drama.introduction || "Tidak ada sinopsis tersedia untuk drama ini."}
            </p>

            {publishedEpisodes.length > 0 && (
              <Link
                href={`/watch/${drama.id}/${publishedEpisodes[0].episode_index}`}
                className="inline-flex items-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-3 sm:px-8 sm:py-3.5 rounded-full font-bold text-sm sm:text-base transition-all shadow-xl hover:shadow-primary/30 hover:-translate-y-0.5 mt-2"
              >
                <Play className="w-5 h-5 fill-current" />
                Mulai Tonton
              </Link>
            )}
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="text-xl font-bold tracking-tight">
            Daftar Episode
            <span className="ml-3 text-sm font-normal text-muted-foreground">
              ({publishedEpisodes.length} tersedia dari {episodes.length})
            </span>
          </h2>

          <div className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-6 lg:grid-cols-8 xl:grid-cols-10 gap-2.5">
            {episodes.map((ep) => {
              const isAvailable = ep.status === "published";
              return (
                <div key={ep.id} className="relative group">
                  {isAvailable ? (
                    <Link
                      href={`/watch/${drama.id}/${ep.episode_index}`}
                      className="flex items-center justify-center h-12 w-full rounded-xl bg-primary/10 hover:bg-primary text-primary hover:text-primary-foreground border border-primary/20 hover:border-transparent text-sm font-semibold transition-all shadow-sm hover:shadow-primary/20 hover:-translate-y-0.5"
                    >
                      {ep.episode_index}
                    </Link>
                  ) : (
                    <div className="flex items-center justify-center h-12 w-full rounded-xl bg-muted/50 text-muted-foreground/40 border border-border text-sm font-semibold cursor-not-allowed relative">
                      {ep.episode_index}
                      <Lock className="absolute top-1 right-1 w-2.5 h-2.5 opacity-50" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {comingSoonEpisodes.length > 0 && (
            <p className="text-sm text-muted-foreground mt-2 flex items-center gap-1.5">
              <Clock className="w-4 h-4" />
              {comingSoonEpisodes.length} episode lainnya segera hadir
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
