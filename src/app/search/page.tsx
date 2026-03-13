import type { Metadata } from "next";
import { Suspense } from "react";
import { SearchLayout } from "@/components/search/SearchLayout";

export const metadata: Metadata = {
  title: "Cari Drama",
  description:
    "Cari dan temukan short drama favoritmu — filter berdasarkan genre, bahasa, dan provider.",
};

export default function SearchPage() {
  return (
    <Suspense 
      fallback={
        <div className="container py-12 animate-pulse space-y-8">
          <div className="flex gap-8">
            <div className="w-full md:w-64 lg:w-72 h-[600px] bg-muted rounded-2xl shrink-0"></div>
            <div className="flex-1 space-y-6">
              <div className="h-14 bg-muted rounded-2xl w-full"></div>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
                {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                  <div key={i} className="aspect-[2/3] w-full bg-muted rounded-2xl" />
                ))}
              </div>
            </div>
          </div>
        </div>
      }
    >
      <SearchLayout />
    </Suspense>
  );
}
