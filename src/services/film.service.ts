import api from "@/lib/axios";
import { Film, ApiResponse } from "@/types/film";

export interface SearchParams {
  q: string;
  type?: "movies" | "series";
  tag?: string;
  language?: string;
  sort_by?: "title" | "created_at" | "updated_at" | "vote_average" | "release_year" | "play_count" | "chapter_count";
  sort_order?: "asc" | "desc";
  page?: number;
  per_page?: number;
}

export const filmService = {
  getFilms: async (page = 1, limit = 20, tag?: string): Promise<ApiResponse<Film[]>> => {
    const response = await api.get<ApiResponse<Film[]>>("/api/moviebox", {
      params: { page, per_page: limit, ...(tag ? { tag } : {}) },
    });
    return response.data;
  },

  getFilmById: async (id: string | number): Promise<any> => {
    const response = await api.get(`/api/moviebox/${id}`);
    return response.data;
  },

  getEpisodes: async (id: string | number, page = 1, perPage = 100): Promise<any> => {
    const response = await api.get(`/api/moviebox/${id}/episodes`, {
      params: { page, per_page: perPage },
    });
    return response.data;
  },

  search: async (params: SearchParams): Promise<ApiResponse<Film[]>> => {
    const response = await api.get<ApiResponse<Film[]>>("/api/moviebox/search", {
      params,
    });
    return response.data;
  },

  getPopular: async (page = 1, perPage = 20, type?: "movies" | "series"): Promise<ApiResponse<Film[]>> => {
    const response = await api.get<ApiResponse<Film[]>>("/api/moviebox/popular", {
      params: { page, per_page: perPage, ...(type ? { type } : {}) },
    });
    return response.data;
  },

  getTrending: async (page = 1, perPage = 20, type?: "movies" | "series"): Promise<ApiResponse<Film[]>> => {
    const response = await api.get<ApiResponse<Film[]>>("/api/moviebox/trending", {
      params: { page, per_page: perPage, ...(type ? { type } : {}) },
    });
    return response.data;
  },
};
