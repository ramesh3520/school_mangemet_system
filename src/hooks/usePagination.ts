'use client';
import { useCallback, useState } from 'react';
import useDebounce from './useDebounce';

interface UsePaginationProps {
  initialPage?: number;
  initialLimit?: number;
  initialSearch?: string;
}

export const usePagination = ({
  initialPage = 1,
  initialLimit = 10,
  initialSearch = '',
}: UsePaginationProps) => {
  const [page, setPage] = useState(initialPage);
  const [limit, setLimit] = useState(initialLimit);
  const [search, setSearch] = useState(initialSearch);
  const [hasMore, setHasMore] = useState(true);

  const debouncedSearch = useDebounce(search, 500);

  const onPaginationButtonClick = useCallback((data: string | number) => {
    if (data === 'pre') {
      setPage(prev => prev - 1);
    } else if (data === 'next') {
      setPage(prev => prev + 1);
    } else if (typeof data === 'number' && !isNaN(data)) {
      setPage(data);
    }
  }, []);

  const handleSearch = useCallback(
    (value: string) => {
      setSearch(value);
    },
    [search]
  );

  const handlePageSize = useCallback((value: number) => {
    setLimit(value);
    setPage(1);
  }, []);

  return {
    page,
    limit,
    search: debouncedSearch,
    onPaginationButtonClick,
    handleSearch,
    handlePageSize,
    setPage,
    hasMore,
    setHasMore,
  };
};
