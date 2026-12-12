import { useEffect, useState } from 'react';
import { searchLocations } from '../api/weather.js';

const MIN_LENGTH = 2;
const DEBOUNCE_MS = 300;

// Suggestions for the search box. status: 'idle' | 'loading' | 'done' | 'error'
export function useLocationSearch(query) {
  const [state, setState] = useState({ results: [], status: 'idle' });

  useEffect(() => {
    const trimmed = query.trim();
    if (trimmed.length < MIN_LENGTH) {
      setState({ results: [], status: 'idle' });
      return undefined;
    }

    setState({ results: [], status: 'loading' });
    const controller = new AbortController();
    const timer = setTimeout(() => {
      searchLocations(trimmed, { count: 5, signal: controller.signal })
        .then((results) => setState({ results, status: 'done' }))
        .catch((error) => {
          if (error.name !== 'AbortError') setState({ results: [], status: 'error' });
        });
    }, DEBOUNCE_MS);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [query]);

  return state;
}
