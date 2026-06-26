import React, { createContext, useContext, useState, useMemo, useCallback } from "react";

interface SearchContextType {
  query: string;
  setQuery: (q: string) => void;
  activeCategory: string;
  setActiveCategory: (cat: string) => void;
}

const SearchContext = createContext<SearchContextType | undefined>(undefined);

export function SearchProvider({ children }: { children: React.ReactNode }) {
  const [query, setQueryState] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");

  const setQuery = useCallback((q: string) => {
    setQueryState(q);
  }, []);

  const value = useMemo(
    () => ({ query, setQuery, activeCategory, setActiveCategory }),
    [query, setQuery, activeCategory, setActiveCategory]
  );

  return (
    <SearchContext.Provider value={value}>
      {children}
    </SearchContext.Provider>
  );
}

export function useSearch(): SearchContextType {
  const context = useContext(SearchContext);
  if (!context) throw new Error("useSearch must be used within a SearchProvider");
  return context;
}
