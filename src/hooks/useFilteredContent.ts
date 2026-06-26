import { useMemo } from "react";
import { useSearch } from "../context/SearchContext";
import { useDebounce } from "./useDebounce";

export function useFilteredContent<T>(
  items: T[],
  searchFields: (item: T) => string[]
): T[] {
  const { query } = useSearch();
  const debouncedQuery = useDebounce(query, 200);

  return useMemo(() => {
    if (!debouncedQuery.trim()) return items;

    const lowerQuery = debouncedQuery.toLowerCase();
    return items.filter((item) =>
      searchFields(item).some((field) =>
        field.toLowerCase().includes(lowerQuery)
      )
    );
  }, [items, debouncedQuery, searchFields]);
}
