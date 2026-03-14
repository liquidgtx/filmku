"use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import useSWR from "swr";
import { FilterSidebar } from "./FilterSidebar";
import { SearchInput } from "./SearchInput";
import { DramaCard } from "@/components/ui/DramaCard";
import { dramaService } from "@/services/drama.service";
import { useDramas } from "@/hooks/useDramas";
import { useDebounce } from "@/hooks/useDebounce";
import { ChevronLeft, ChevronRight, SlidersHorizontal, X } from "lucide-react";

export function SearchLayout() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const initialQuery = searchParams.get("q") || "";
  const initialGenre = searchParams.get("genre") || "";
  const initialLang = searchParams.get("lang") || "";

  const [globalSearchStr, setGlobalSearchStr] = useState(initialQuery);
  const [activeGenre, setActiveGenre] = useState(initialGenre);
  const [activeLang, setActiveLang] = useState(initialLang);
  const [page, setPage] = useState(1);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  const activeFilterCount = (activeGenre ? 1 : 0) + (activeLang ? 1 : 0);

  const debouncedQuery = useDebounce(globalSearchStr, 400);

  const isSearching = !!(debouncedQuery || activeGenre || activeLang);

  // Reset page when filters change
  useEffect(() => {
    setPage(1);
  }, [debouncedQuery, activeGenre, activeLang]);

  // Sync state to URL
  useEffect(() => {
    const params = new URLSearchParams();
    if (debouncedQuery) params.set("q", debouncedQuery);
    if (activeGenre) params.set("genre", activeGenre);
    if (activeLang) params.set("lang", activeLang);

    const newPath = `/search${params.toString() ? `?${params.toString()}` : ""}`;
    router.replace(newPath, { scroll: false });
  }, [debouncedQuery, activeGenre, activeLang, router]);

  // Search via /api/search endpoint
  const {
    data: searchData,
    error: searchError,
    isLoading: searchLoading,
  } = useSWR(
    isSearching
      ? `search-${debouncedQuery}-${activeGenre}-${activeLang}-${page}`
      : null,
    () =>
      dramaService.search({
        q: debouncedQuery || "*",
        tag: activeGenre || undefined,
        language: activeLang || undefined,
        page,
        per_page: 20,
      }),
    { revalidateOnFocus: false, dedupingInterval: 30_000 }
  );

  // Recommendations: latest dramas when not searching
  const {
    dramas: recDramas,
    isLoading: recLoading,
    isError: recError,
  } = useDramas(1, 20);

  const searchResults = searchData?.data || [];
  const searchMeta = searchData?.meta;
  const totalPages = searchMeta?.total_pages || 1;

  const displayDramas = isSearching ? searchResults : recDramas;
  const isLoading = isSearching ? searchLoading : recLoading;
  const isError = isSearching ? searchError : recError;

  // Page numbers for pagination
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
    <div className="container py-8 md:py-12">
      <div className="flex flex-col md:flex-row gap-8">
        {/* Sidebar - hidden on mobile */}
        <aside className="hidden md:block w-64 lg:w-72 shrink-0">
          <FilterSidebar
            activeGenre={activeGenre}
            activeLanguage={activeLang}
            onGenreChange={setActiveGenre}
            onLanguageChange={setActiveLang}
          />
        </aside>

        {/* Mobile filter overlay */}
        {mobileFilterOpen && (
          <div className="fixed inset-0 z-50 md:hidden">
            <div
              className="absolute inset-0 bg-black/50 backdrop-blur-sm"
              onClick={() => setMobileFilterOpen(false)}
            />
            <div className="absolute bottom-0 left-0 right-0 max-h-[75vh] overflow-y-auto bg-background rounded-t-3xl p-6 animate-in slide-in-from-bottom duration-300">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold">Filter</h2>
                <button
                  onClick={() => setMobileFilterOpen(false)}
                  className="p-2 rounded-xl hover:bg-muted transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <FilterSidebar
                activeGenre={activeGenre}
                activeLanguage={activeLang}
                onGenreChange={(genre) => {
                  setActiveGenre(genre);
                }}
                onLanguageChange={(lang) => {
                  setActiveLang(lang);
                }}
              />
            </div>
          </div>
        )}

        {/* Content */}
        <div className="flex-1 space-y-6">
          <div className="flex gap-2">
            <div className="flex-1">
              <SearchInput
                keyword={globalSearchStr}
                onChange={setGlobalSearchStr}
                isLoading={isLoading}
              />
            </div>
            {/* Mobile filter button */}
            <button
              onClick={() => setMobileFilterOpen(true)}
              className="md:hidden flex items-center justify-center w-14 h-14 rounded-2xl border border-input bg-background/50 hover:bg-muted transition-all shadow-sm hover:shadow-md shrink-0 relative"
              aria-label="Filter"
            >
              <SlidersHorizontal className="w-5 h-5" />
              {activeFilterCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-primary text-primary-foreground text-xs font-bold flex items-center justify-center">
                  {activeFilterCount}
                </span>
              )}
            </button>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold tracking-tight">
                {isSearching ? "Hasil Pencarian" : "Drama Terbaru"}
              </h2>
              {isSearching && searchMeta && (
                <span className="text-sm text-muted-foreground font-medium">
                  {searchMeta.total} drama ditemukan
                </span>
              )}
            </div>

            {isLoading ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-5">
                {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                  <div
                    key={i}
                    className="aspect-[2/3] w-full bg-muted animate-pulse rounded-2xl"
                  />
                ))}
              </div>
            ) : isError ? (
              <div className="p-8 text-center bg-destructive/10 text-destructive rounded-2xl border border-destructive/20">
                <p className="font-medium">Gagal memuat data.</p>
                <p className="text-sm opacity-80 mt-1">
                  Coba muat ulang halaman atau periksa koneksi internet kamu.
                </p>
              </div>
            ) : displayDramas.length === 0 ? (
              <div className="p-12 text-center bg-muted/30 rounded-2xl border border-border flex flex-col items-center justify-center min-h-[250px] sm:min-h-[400px]">
                <span className="text-4xl mb-4">🕵️‍♂️</span>
                <p className="font-medium text-lg text-foreground">
                  Drama tidak ditemukan
                </p>
                <p className="text-sm text-muted-foreground mt-2 max-w-sm">
                  Tidak ada drama yang cocok dengan &quot;{debouncedQuery}
                  &quot;. Coba kata kunci lain.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-5">
                {displayDramas.map((drama: any) => (
                  <DramaCard
                    key={drama.id}
                    id={drama.id}
                    title={drama.title}
                    coverImage={drama.cover_url}
                    episodeCount={drama.chapter_count}
                  />
                ))}
              </div>
            )}

            {/* Pagination untuk hasil search */}
            {isSearching && totalPages > 1 && !isLoading && (
              <div className="flex items-center justify-center gap-1.5 pt-4">
                <button
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page === 1}
                  className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-muted hover:bg-primary/20 hover:text-primary text-muted-foreground disabled:opacity-30 disabled:pointer-events-none transition-colors"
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
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
