export interface Film {
  id: string | number;
  title: string;
  cover_url: string;
  chapter_count: number;
  introduction?: string;
  genre?: string[];
  language?: string | null;
  is_dubbed?: boolean;
  provider_name?: string;
  provider_slug?: string;
  play_count?: number;
  release_year?: number;
  vote_average?: number;
  raw_data?: Record<string, any>;
}

export interface Subtitle {
  lang: string;
  label: string;
  url: string;
}

export interface Episode {
  id: string | number;
  film_id: string | number;
  episode_index: number;
  episode_name: string;
  video_url: string;
  qualities: { [key: string]: string } | null;
  subtitles: Subtitle[] | null;
  status: "published" | "coming_soon";
  released_at: string | null;
  created_at: string;
}

export interface FilmDetail extends Film {
  data: {
    chapters: Episode[];
  };
}

export interface ApiResponse<T> {
  data: T;
  meta?: {
    total: number;
    page: number;
    per_page: number;
    total_pages: number;
  };
}
