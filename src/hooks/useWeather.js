import { useCallback, useEffect, useRef, useState } from 'react';
import { DEFAULT_LOCATION, fetchForecast, searchLocations } from '../api/weather.js';
import { loadLocation, saveLocation } from '../utils/storage.js';

// status: 'loading' | 'success' | 'error'
// searchStatus: 'idle' | 'searching' | 'not-found'
export function useWeather() {
  const [location, setLocation] = useState(() => loadLocation() ?? DEFAULT_LOCATION);
  const [weather, setWeather] = useState(null);
  const [status, setStatus] = useState('loading');
  const [searchStatus, setSearchStatus] = useState('idle');
  const [reloadKey, setReloadKey] = useState(0);
  const searchController = useRef(null);

  useEffect(() => {
    const controller = new AbortController();
    setStatus('loading');

    fetchForecast(location, { signal: controller.signal })
      .then((data) => {
        setWeather(data);
        setStatus('success');
      })
      .catch((error) => {
        if (error.name !== 'AbortError') setStatus('error');
      });

    return () => controller.abort();
  }, [location, reloadKey]);

  const selectLocation = useCallback((place) => {
    saveLocation(place);
    setLocation(place);
    setSearchStatus('idle');
  }, []);

  const search = useCallback(
    async (query) => {
      const trimmed = query.trim();
      if (!trimmed) return;

      searchController.current?.abort();
      const controller = new AbortController();
      searchController.current = controller;
      setSearchStatus('searching');

      try {
        const [place] = await searchLocations(trimmed, { count: 1, signal: controller.signal });
        if (!place) {
          setSearchStatus('not-found');
          return;
        }
        setSearchStatus('idle');
        selectLocation(place);
      } catch (error) {
        if (error.name === 'AbortError') return;
        setSearchStatus('idle');
        setStatus('error');
      }
    },
    [selectLocation],
  );

  const retry = useCallback(() => setReloadKey((key) => key + 1), []);

  return { weather, status, searchStatus, search, selectLocation, retry };
}
