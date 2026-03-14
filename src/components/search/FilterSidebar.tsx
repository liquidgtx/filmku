import { Check } from "lucide-react";

interface FilterSidebarProps {
  activeGenre: string;
  activeLanguage: string;
  onGenreChange: (genre: string) => void;
  onLanguageChange: (lang: string) => void;
}

export function FilterSidebar({
  activeGenre,
  activeLanguage,
  onGenreChange,
  onLanguageChange,
}: FilterSidebarProps) {
  const genres = ["Semua", "Romantis", "CEO", "Keluarga", "Komedi", "Action", "Drama", "Thriller"];
  const languages = [
    { id: "all", label: "Semua Bahasa" },
    { id: "id", label: "Indonesia" },
    { id: "en", label: "Inggris" },
    { id: "zh", label: "Mandarin" },
  ];

  return (
    <div className="w-full space-y-8 md:bg-card md:rounded-2xl md:p-6 md:border md:border-border md:shadow-sm md:sticky md:top-24">
      {/* Genre Filter */}
      <div className="space-y-4">
        <h3 className="font-semibold text-lg tracking-tight">Kategori</h3>
        <div className="flex flex-wrap gap-2">
          {genres.map((genre) => (
            <button
              key={genre}
              onClick={() => onGenreChange(genre === "Semua" ? "" : genre)}
              className={`px-4 py-2 text-sm font-medium rounded-xl transition-all ${
                (activeGenre === genre || (activeGenre === "" && genre === "Semua"))
                  ? "bg-primary text-primary-foreground shadow-md shadow-primary/20"
                  : "bg-secondary/50 text-secondary-foreground hover:bg-secondary hover:shadow-sm"
              }`}
            >
              {genre}
            </button>
          ))}
        </div>
      </div>

      <div className="w-full h-px bg-border" />

      {/* Language Filter */}
      <div className="space-y-4">
        <h3 className="font-semibold text-lg tracking-tight">Bahasa</h3>
        <div className="flex flex-col gap-2">
          {languages.map((lang) => (
            <button
              key={lang.id}
              onClick={() => onLanguageChange(lang.id === "all" ? "" : lang.id)}
              className={`flex items-center justify-between px-4 py-3 text-sm font-medium rounded-xl transition-all ${
                (activeLanguage === lang.id || (activeLanguage === "" && lang.id === "all"))
                  ? "bg-primary/10 text-primary border border-primary/20"
                  : "bg-transparent text-muted-foreground hover:bg-secondary/50 hover:text-foreground border border-transparent"
              }`}
            >
              <span>{lang.label}</span>
              {(activeLanguage === lang.id || (activeLanguage === "" && lang.id === "all")) && (
                <Check className="w-4 h-4" />
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
