interface FilterSidebarProps {
  activeGenre: string;
  onGenreChange: (genre: string) => void;
}

export function FilterSidebar({
  activeGenre,
  onGenreChange,
}: FilterSidebarProps) {
  const genres = ["All", "Drama", "Comedy", "Documentary", "Horror", "Thriller", "Romance", "Action", "Crime", "Fantasy", "Family"];

  return (
    <div className="w-full space-y-8 md:bg-card md:rounded-2xl md:p-6 md:border md:border-border md:shadow-sm md:sticky md:top-24">
      {/* Genre Filter */}
      <div className="space-y-4">
        <h3 className="font-semibold text-lg tracking-tight">Category</h3>
        <div className="flex flex-wrap gap-2">
          {genres.map((genre) => (
            <button
              key={genre}
              onClick={() => onGenreChange(genre === "All" ? "" : genre)}
              className={`px-4 py-2 text-sm font-medium rounded-xl transition-all ${
                (activeGenre === genre || (activeGenre === "" && genre === "All"))
                  ? "bg-primary text-primary-foreground shadow-md shadow-primary/20"
                  : "bg-secondary/50 text-secondary-foreground hover:bg-secondary hover:shadow-sm"
              }`}
            >
              {genre}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
