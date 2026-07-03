import { useQuery } from '@tanstack/react-query';
import { useDebounce } from '@/shared/hooks/useDebounce';
import { useSearchStore } from '../store/searchStore';
import { searchService } from '../services/searchService';

export function useSearch() {
  const query = useSearchStore((state) => state.query);
  const debouncedQuery = useDebounce(query, 300);

  const result = useQuery({
    queryKey: ['search', debouncedQuery],
    queryFn: () => searchService.search(debouncedQuery),
    enabled: debouncedQuery.trim().length > 0,
  });

  return { ...result, query, debouncedQuery };
}
