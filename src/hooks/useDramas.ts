import useSWR from 'swr';
import { dramaService } from '@/services/drama.service';

const SWR_OPTIONS = {
  revalidateOnFocus: false,
  dedupingInterval: 60000,
};

export function useDramas(page = 1, limit = 20, tag?: string) {
  const { data, error, isLoading } = useSWR(
    `/api/dramas?page=${page}&per_page=${limit}${tag ? `&tag=${tag}` : ''}`,
    () => dramaService.getDramas(page, limit, tag),
    SWR_OPTIONS
  );

  return {
    dramas: data?.data || [],
    meta: data?.meta,
    isLoading,
    isError: error,
  };
}
