// src/hooks/useAISuggestions.js
import { useState, useEffect, useMemo } from 'react';
import Fuse from 'fuse.js';
import searchIndex from '../data/searchIndex';

// Real fuzzy search over RehabFlow's actual services + synonyms.
// Typo-tolerant (e.g. "ultrasond" still matches "Ultrasound") and
// matches on related terms, not just exact substrings.
const fuseOptions = {
  keys: [
    { name: 'term', weight: 0.6 },
    { name: 'keywords', weight: 0.4 }
  ],
  threshold: 0.4,   // lower = stricter match
  ignoreLocation: true,
  minMatchCharLength: 2
};

const useAISuggestions = (query) => {
  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(false);

  const fuse = useMemo(() => new Fuse(searchIndex, fuseOptions), []);

  useEffect(() => {
    const trimmed = query.trim();

    if (!trimmed) {
      setSuggestions([]);
      return;
    }

    setLoading(true);

    const timer = setTimeout(() => {
      const results = fuse.search(trimmed, { limit: 6 });
      setSuggestions(results.map((r) => r.item.term));
      setLoading(false);
    }, 200); // debounce, no fake delay needed - this is a real (fast) computation

    return () => clearTimeout(timer);
  }, [query, fuse]);

  return { suggestions, loading, error: null };
};

export default useAISuggestions;
