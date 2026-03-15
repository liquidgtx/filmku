import Link from "next/link";
import { Search, Clapperboard } from "lucide-react";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="bg-primary text-primary-foreground p-1.5 rounded-lg group-hover:bg-primary/90 transition-colors">
            <Clapperboard className="w-5 h-5" />
          </div>
          <span className="font-bold text-xl hidden sm:inline-block tracking-tight text-foreground">
            Filmix
          </span>
        </Link>

        {/* Search Placeholder (will be replaced by full search later) */}
        <div className="flex-1 max-w-xs sm:max-w-sm mx-2 sm:mx-4">
          <Link href="/search">
            <div className="relative group w-full cursor-pointer">
              <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-muted-foreground group-hover:text-foreground transition-colors">
                <Search className="w-4 h-4" />
              </div>
              <div className="w-full pl-10 pr-4 py-2 bg-muted/50 border border-transparent hover:border-border rounded-full text-sm text-muted-foreground flex items-center transition-all duration-200 ease-in-out">
                <span>Search titles...</span>
              </div>
            </div>
          </Link>
        </div>

        {/* Right actions */}
        <div className="flex items-center gap-2">
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
