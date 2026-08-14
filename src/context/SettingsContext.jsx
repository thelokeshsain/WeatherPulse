// ========================================
// WeatherPulse — Settings Context Provider
// ========================================

import { useCallback } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { useTheme } from '../hooks/useTheme';
import { SettingsContext } from './settingsContextCore';
import {
  STORAGE_KEYS,
  UNITS,
  MAX_FAVORITES,
  MAX_RECENT_SEARCHES,
} from '../utils/constants';

export { useSettings } from '../hooks/useSettings';

export function SettingsProvider({ children }) {
  const themeHook = useTheme();
  const [units, setUnits] = useLocalStorage(STORAGE_KEYS.UNITS, UNITS.METRIC);
  const [favorites, setFavorites] = useLocalStorage(STORAGE_KEYS.FAVORITES, []);
  const [recentSearches, setRecentSearches] = useLocalStorage(STORAGE_KEYS.RECENT_SEARCHES, []);
  const [soundEnabled, setSoundEnabled] = useLocalStorage(STORAGE_KEYS.SOUND_ENABLED, false);
  const [lastLocation, setLastLocation] = useLocalStorage(STORAGE_KEYS.LAST_LOCATION, null);

  // Toggle units between metric and imperial
  const toggleUnits = useCallback(() => {
    setUnits((prev) => (prev === UNITS.METRIC ? UNITS.IMPERIAL : UNITS.METRIC));
  }, [setUnits]);

  // Add a location to favorites
  const addFavorite = useCallback(
    (location) => {
      setFavorites((prev) => {
        // Check if already exists
        const exists = prev.some(
          (f) => f.lat.toFixed(2) === location.lat.toFixed(2) &&
                 f.lon.toFixed(2) === location.lon.toFixed(2)
        );
        if (exists) return prev;
        const updated = [location, ...prev].slice(0, MAX_FAVORITES);
        return updated;
      });
    },
    [setFavorites]
  );

  // Remove a location from favorites
  const removeFavorite = useCallback(
    (location) => {
      setFavorites((prev) =>
        prev.filter(
          (f) =>
            f.lat.toFixed(2) !== location.lat.toFixed(2) ||
            f.lon.toFixed(2) !== location.lon.toFixed(2)
        )
      );
    },
    [setFavorites]
  );

  // Check if a location is favorited
  const isFavorite = useCallback(
    (location) => {
      if (!location) return false;
      return favorites.some(
        (f) =>
          f.lat.toFixed(2) === location.lat.toFixed(2) &&
          f.lon.toFixed(2) === location.lon.toFixed(2)
      );
    },
    [favorites]
  );

  // Add to recent searches
  const addRecentSearch = useCallback(
    (location) => {
      setRecentSearches((prev) => {
        // Remove duplicates
        const filtered = prev.filter(
          (r) =>
            r.lat.toFixed(2) !== location.lat.toFixed(2) ||
            r.lon.toFixed(2) !== location.lon.toFixed(2)
        );
        return [location, ...filtered].slice(0, MAX_RECENT_SEARCHES);
      });
    },
    [setRecentSearches]
  );

  // Clear recent searches
  const clearRecentSearches = useCallback(() => {
    setRecentSearches([]);
  }, [setRecentSearches]);

  // Clear favorites
  const clearFavorites = useCallback(() => {
    setFavorites([]);
  }, [setFavorites]);

  const value = {
    // Theme
    ...themeHook,
    // Units
    units,
    setUnits,
    toggleUnits,
    // Favorites
    favorites,
    addFavorite,
    removeFavorite,
    isFavorite,
    clearFavorites,
    // Recent searches
    recentSearches,
    addRecentSearch,
    clearRecentSearches,
    // Sound
    soundEnabled,
    setSoundEnabled,
    // Last location
    lastLocation,
    setLastLocation,
  };

  return (
    <SettingsContext.Provider value={value}>
      {children}
    </SettingsContext.Provider>
  );
}
