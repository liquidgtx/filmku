import Image from "next/image";
import Link from "next/link";
import { Play } from "lucide-react";

interface DramaCardProps {
  id: string | number;
  title: string;
  coverImage: string;
  episodeCount: number;
  priority?: boolean;
}

export function DramaCard({ id, title, coverImage, episodeCount, priority = false }: DramaCardProps) {
  return (
    <Link href={`/drama/${id}`} className="group relative rounded-xl overflow-hidden block aspect-[2/3] bg-muted w-full transition-all duration-300 hover:ring-2 ring-primary ring-offset-2 ring-offset-background">
      <div className="absolute inset-0 bg-muted flex items-center justify-center">
        <span className="text-muted-foreground text-xs uppercase tracking-widest opacity-50">Cover</span>
      </div>

      {coverImage && (
        <Image
          src={coverImage}
          alt={title}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
          quality={70}
          loading={priority ? "eager" : "lazy"}
          priority={priority}
          className="object-cover z-10 transition-transform duration-500 group-hover:scale-105"
        />
      )}

      <div className="absolute top-2 right-2 z-20 bg-black/60 backdrop-blur-sm text-white text-xs font-semibold px-2 py-1 rounded-md flex items-center gap-1 shadow-sm">
        <Play className="w-3 h-3 fill-current" />
        <span>{episodeCount} Eps</span>
      </div>

      <div className="absolute inset-0 z-20 bg-gradient-to-t from-black/90 via-black/20 to-transparent flex items-end p-4">
        <h3 className="text-white font-medium text-sm sm:text-base line-clamp-2 leading-tight drop-shadow-md">
          {title}
        </h3>
      </div>
    </Link>
  );
}
