import api from "@/lib/axios";
import { Drama, ApiResponse } from "@/types/drama";

export interface SearchParams {
  q: string;
  provider?: string;
  tag?: string;
  language?: string;
  sort_by?: "title" | "created_at" | "updated_at";
  sort_order?: "asc" | "desc";
  page?: number;
  per_page?: number;
}

export const dramaService = {
  getDramas: async (page = 1, limit = 20, tag?: string): Promise<ApiResponse<Drama[]>> => {
    const response = await api.get<ApiResponse<Drama[]>>("/api/dramas", {
      params: { page, per_page: limit, ...(tag ? { tag } : {}) },
    });
    return response.data;
  },

  getDramaById: async (id: string | number): Promise<any> => {
    const response = await api.get(`/api/dramas/${id}`);
    return response.data;
  },

  search: async (params: SearchParams): Promise<ApiResponse<Drama[]>> => {
    const response = await api.get<ApiResponse<Drama[]>>("/api/search", {
      params,
    });
    return response.data;
  },

  getPopular: async (page = 1, perPage = 20): Promise<ApiResponse<Drama[]>> => {
    const response = await api.get<ApiResponse<Drama[]>>("/api/dramas/popular", {
      params: { page, per_page: perPage },
    });
    return response.data;
  },

  getTrending: async (page = 1, perPage = 20): Promise<ApiResponse<Drama[]>> => {
    const response = await api.get<ApiResponse<Drama[]>>("/api/dramas/trending", {
      params: { page, per_page: perPage },
    });
    return response.data;
  },

  getTags: async (): Promise<any> => {
    const response = await api.get("/api/tags");
    return response.data;
  },
};
