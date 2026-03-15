"use client";

import { useState } from "react";
import { HeroSection } from "@/components/home/HeroSection";
import { FilmGrid } from "@/components/home/FilmGrid";

const CATEGORIES = [
  { label: "All", tag: "" },
  { label: "Drama", tag: "Drama" },
  { label: "Comedy", tag: "Comedy" },
  { label: "Documentary", tag: "Documentary" },
  { label: "Horror", tag: "Horror" },
  { label: "Thriller", tag: "Thriller" },
  { label: "Romance", tag: "Romance" },
  { label: "Action", tag: "Action" },
  { label: "Crime", tag: "Crime" },
  { label: "Fantasy", tag: "Fantasy" },
  { label: "Family", tag: "Family" },
];

export default function Home() {
  const [activeTag, setActiveTag] = useState("");

  return (
    <div className="pb-10">
      <HeroSection />

      <div className="container pt-12 pb-2">
        <div className="flex gap-3 overflow-x-auto no-scrollbar pb-4">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.tag}
              onClick={() => setActiveTag(cat.tag)}
              className={`px-5 py-2 whitespace-nowrap rounded-full text-sm font-medium transition-all ${
                activeTag === cat.tag
                  ? "bg-primary text-primary-foreground shadow-md shadow-primary/20"
                  : "bg-secondary/50 hover:bg-secondary text-secondary-foreground"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      <FilmGrid tag={activeTag || undefined} />
    </div>
  );
}
