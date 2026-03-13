export interface Drama {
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
}

export interface Episode {
  id: string | number;
  drama_id: string | number;
  external_id: string;
  episode_index: number;
  episode_name: string;
  video_url: string;
  subtitle_url: string | null;
  subtitles: null | object;
  qualities: { [key: string]: string } | null;
  status: "published" | "coming_soon";
  released_at: string | null;
  created_at: string;
}

export interface DramaDetail extends Drama {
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
