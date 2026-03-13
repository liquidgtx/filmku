"use client";

import { useState } from "react";
import { HeroSection } from "@/components/home/HeroSection";
import { DramaGrid } from "@/components/home/DramaGrid";

const CATEGORIES = [
  { label: "Semua", tag: "" },
  { label: "Romansa", tag: "Romansa" },
  { label: "CEO", tag: "Ceo" },
  { label: "Keluarga", tag: "Keluarga" },
  { label: "Time Travel", tag: "Time Travel" },
  { label: "Balas Dendam", tag: "Pembalasan dendam" },
  { label: "Komedi", tag: "Komedi" },
  { label: "Action", tag: "Counterattack" },
  { label: "Drama", tag: "Drama" },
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

      <DramaGrid tag={activeTag || undefined} />
    </div>
  );
}
