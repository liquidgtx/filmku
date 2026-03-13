"use client";

import { Search, X } from "lucide-react";
import { useRef } from "react";

interface SearchInputProps {
  keyword: string;
  onChange: (value: string) => void;
  isLoading?: boolean;
}

export function SearchInput({ keyword, onChange, isLoading }: SearchInputProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  const clearSearch = () => {
    onChange("");
    inputRef.current?.focus();
  };

  return (
    <div className="relative w-full group">
      <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none text-muted-foreground group-focus-within:text-primary transition-colors">
        <Search className="w-5 h-5" />
      </div>

      <input
        ref={inputRef}
        type="text"
        value={keyword}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Cari judul drama, aktor, atau keyword..."
        className="flex h-14 w-full rounded-2xl border border-input bg-background/50 pl-12 pr-12 py-2 text-base ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 transition-all shadow-sm hover:shadow-md focus:shadow-md"
      />

      <div className="absolute inset-y-0 right-0 flex items-center pr-3">
        {isLoading ? (
          <div className="w-5 h-5 border-2 border-primary border-t-transparent rounded-full animate-spin" />
        ) : keyword ? (
          <button
            onClick={clearSearch}
            className="p-1.5 rounded-full hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
            aria-label="Clear search"
          >
            <X className="w-4 h-4" />
          </button>
        ) : null}
      </div>
    </div>
  );
}
