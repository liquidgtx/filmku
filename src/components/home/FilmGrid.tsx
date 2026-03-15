"use client";

import { useState, useEffect } from "react";
import { useFilms } from "@/hooks/useFilms";
import { FilmCard } from "@/components/ui/FilmCard";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface FilmGridProps {
  tag?: string;
}

export function FilmGrid({ tag }: FilmGridProps) {
  const [page, setPage] = useState(1);

  useEffect(() => {
    setPage(1);
  }, [tag]);

  const { films, meta, isLoading, isError } = useFilms(page, 20, tag);
  const totalPages = meta?.total_pages || 1;

  if (isLoading) {
    return (
      <div className="container py-8">
        <h2 className="text-2xl font-bold mb-6">
          {tag || "Latest Films"}
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4">
          {[...Array(20)].map((_, i) => (
            <div key={i} className="bg-muted aspect-[2/3] rounded-xl animate-pulse" />
          ))}
        </div>
      </div>
    );
  }

  if (isError || !films || films.length === 0) {
    return (
      <div className="container py-12 text-center text-muted-foreground">
        {tag
          ? `No films found in "${tag}" category.`
          : "No films available at this time."}
      </div>
    );
  }

  const seen = new Set<string | number>();
  const displayFilms = films.filter((film: any) => {
    if (seen.has(film.id)) return false;
    seen.add(film.id);
    return true;
  });

  const getPageNumbers = () => {
    const pages: (number | "...")[] = [];
    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      pages.push(1);
      if (page > 3) pages.push("...");
      const start = Math.max(2, page - 1);
      const end = Math.min(totalPages - 1, page + 1);
      for (let i = start; i <= end; i++) pages.push(i);
      if (page < totalPages - 2) pages.push("...");
      pages.push(totalPages);
    }
    return pages;
  };

  return (
    <section className="container py-8 space-y-8">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold tracking-tight">
          {tag || "Latest Films"}
        </h2>
        {meta && (
          <span className="text-sm text-muted-foreground">
            Page {page} of {totalPages}
          </span>
        )}
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4 md:gap-5">
        {displayFilms.map((film: any) => (
          <FilmCard
            key={film.id}
            id={film.id}
            title={film.title}
            coverImage={film.cover_url}
            episodeCount={film.chapter_count}
          />
        ))}
      </div>

      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-1.5 pt-4">
          <button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1}
            className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-muted hover:bg-primary/20 hover:text-primary text-muted-foreground disabled:opacity-30 disabled:pointer-events-none transition-colors"
            aria-label="Previous page"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          {getPageNumbers().map((p, i) =>
            p === "..." ? (
              <span
                key={`dots-${i}`}
                className="w-10 h-10 flex items-center justify-center text-muted-foreground text-sm"
              >
                ...
              </span>
            ) : (
              <button
                key={p}
                onClick={() => setPage(p)}
                className={`w-10 h-10 rounded-xl text-sm font-semibold transition-all ${
                  page === p
                    ? "bg-primary text-primary-foreground shadow-md shadow-primary/20"
                    : "bg-muted hover:bg-primary/20 hover:text-primary text-muted-foreground"
                }`}
              >
                {p}
              </button>
            )
          )}

          <button
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
            className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-muted hover:bg-primary/20 hover:text-primary text-muted-foreground disabled:opacity-30 disabled:pointer-events-none transition-colors"
            aria-label="Next page"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </section>
  );
}
