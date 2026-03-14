"use client";

import { useDramas } from "@/hooks/useDramas";
import { Play, ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useState, useEffect, useCallback } from "react";

export function HeroSection() {
  const { dramas, isLoading, isError } = useDramas(1, 20);

  const [activeIndex, setActiveIndex] = useState(0);

  const trendingList = dramas.slice(0, 5);

  const nextSlide = useCallback(
    () => setActiveIndex((curr) => (curr + 1) % trendingList.length),
    [trendingList.length]
  );
  const prevSlide = useCallback(
    () => setActiveIndex((curr) => (curr === 0 ? trendingList.length - 1 : curr - 1)),
    [trendingList.length]
  );

  useEffect(() => {
    if (trendingList.length === 0) return;
    const interval = setInterval(nextSlide, 5000);
    return () => clearInterval(interval);
  }, [trendingList.length, nextSlide]);

  if (isLoading) {
    return (
      <div className="w-full h-[50vh] sm:h-[60vh] min-h-[300px] sm:min-h-[400px] md:min-h-[500px] bg-muted animate-pulse flex items-center justify-center">
        <span className="text-muted-foreground">Memuat trending drama...</span>
      </div>
    );
  }

  if (isError || trendingList.length === 0) return null;

  const featuredDrama = trendingList[activeIndex];
  const nextIndex = (activeIndex + 1) % trendingList.length;

  return (
    <div className="relative w-full h-[55vh] sm:h-[60vh] md:h-[70vh] min-h-[320px] sm:min-h-[400px] md:min-h-[500px] max-h-[800px] overflow-hidden group">
      {/* Only render active slide + preload next */}
      {trendingList.map((drama, index) => {
        const isActive = index === activeIndex;
        const isNext = index === nextIndex;

        // Only mount active and next slide, skip if no cover image
        if (!isActive && !isNext) return null;
        if (!drama.cover_url) return null;

        return (
          <div
            key={drama.id}
            className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
              isActive ? "opacity-100 z-10" : "opacity-0 z-0"
            }`}
          >
            <Image
              src={drama.cover_url}
              alt={drama.title}
              fill
              priority={index === 0}
              loading={index === 0 ? "eager" : "lazy"}
              sizes="100vw"
              quality={75}
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-r from-background via-background/40 to-transparent" />
          </div>
        );
      })}

      {/* Content Overlay */}
      <div className="relative z-20 container h-full flex flex-col justify-end pb-12 sm:pb-16 md:pb-24">
        <div className="absolute top-1/2 -translate-y-1/2 left-2 right-2 sm:left-4 sm:right-4 flex justify-between opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none container px-0">
          <button
            onClick={prevSlide}
            className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-background/20 hover:bg-background/40 backdrop-blur-md flex items-center justify-center text-white pointer-events-auto transition-all"
            aria-label="Previous Slide"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            onClick={nextSlide}
            className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-background/20 hover:bg-background/40 backdrop-blur-md flex items-center justify-center text-white pointer-events-auto transition-all"
            aria-label="Next Slide"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>

        <div className="max-w-3xl space-y-3 sm:space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/80 text-primary-foreground backdrop-blur-md text-[10px] sm:text-xs font-bold mb-2 uppercase tracking-wider">
            🔥 Top {activeIndex + 1} Trending
          </div>

          <h1
            key={`title-${featuredDrama.id}`}
            className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-foreground dark:text-white tracking-tight leading-tight animate-in slide-in-from-bottom-5 fade-in duration-700"
          >
            {featuredDrama.title}
          </h1>

          <p
            key={`desc-${featuredDrama.id}`}
            className="text-muted-foreground dark:text-gray-200 text-xs sm:text-sm md:text-base lg:text-lg line-clamp-2 sm:line-clamp-3 max-w-2xl animate-in slide-in-from-bottom-5 fade-in duration-700 delay-100 fill-mode-backwards"
          >
            {featuredDrama.introduction || "Tonton drama eksklusif terbaru dengan episode penuh dan resolusi tinggi hanya di Dramix."}
          </p>

          <div
            key={`btns-${featuredDrama.id}`}
            className="pt-3 sm:pt-6 flex flex-wrap gap-2 sm:gap-4 animate-in slide-in-from-bottom-5 fade-in duration-700 delay-200 fill-mode-backwards"
          >
            <Link
              href={`/watch/${featuredDrama.id}/1`}
              className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground hover:bg-primary/90 px-5 py-2.5 sm:px-8 sm:py-3.5 rounded-full font-bold text-sm sm:text-base transition-all shadow-xl hover:shadow-primary/25 hover:-translate-y-1"
            >
              <Play className="w-4 h-4 sm:w-5 sm:h-5 fill-current" />
              Tonton Sekarang
            </Link>
            <Link
              href={`/drama/${featuredDrama.id}`}
              className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white backdrop-blur-md px-5 py-2.5 sm:px-8 sm:py-3.5 rounded-full font-bold text-sm sm:text-base transition-all"
            >
              Detail Info
            </Link>
          </div>
        </div>
      </div>

      {/* Pagination Indicators */}
      <div className="absolute bottom-6 left-0 right-0 z-20 flex justify-center gap-2">
        {trendingList.map((_, index) => (
          <button
            key={index}
            onClick={() => setActiveIndex(index)}
            className={`transition-all duration-300 rounded-full ${
              index === activeIndex
                ? "w-8 h-2 bg-primary"
                : "w-2 h-2 bg-white/40 hover:bg-white/80"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
