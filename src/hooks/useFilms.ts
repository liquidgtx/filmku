import useSWR from 'swr';
import { filmService } from '@/services/film.service';

const SWR_OPTIONS = {
  revalidateOnFocus: false,
  dedupingInterval: 60000,
};

export function useFilms(page = 1, limit = 20, tag?: string) {
  const { data, error, isLoading } = useSWR(
    `/api/moviebox?page=${page}&per_page=${limit}${tag ? `&tag=${tag}` : ''}`,
    () => filmService.getFilms(page, limit, tag),
    SWR_OPTIONS
  );

  return {
    films: data?.data || [],
    meta: data?.meta,
    isLoading,
    isError: error,
  };
}
