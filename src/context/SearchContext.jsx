import React, { createContext, useContext, useState } from "react";

// 1. Create Context
const SearchContext = createContext();

// 2. Create Provider
export function SearchProvider({ children }) {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <SearchContext.Provider value={{ searchQuery, setSearchQuery }}>
      {children}
    </SearchContext.Provider>
  );
}

// 3. Custom Hook (so you can call useSearch anywhere)
export function useSearch() {
  return useContext(SearchContext);
}
