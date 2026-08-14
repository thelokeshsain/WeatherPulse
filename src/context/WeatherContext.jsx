// ========================================
// WeatherPulse — Weather Context Provider
// ========================================

import { useCallback, useEffect, useState } from 'react';
import { useWeather } from '../hooks/useWeather';
import { useSettings } from '../hooks/useSettings';
import { WeatherContext } from './weatherContextCore';

export { useWeatherContext } from '../hooks/useWeatherContext';

export function WeatherProvider({ children }) {
  const weather = useWeather();
  const { units, lastLocation, setLastLocation, addRecentSearch } = useSettings();
  const [selectedDate, setSelectedDate] = useState(null);

  /**
   * Load weather for a location object { name, lat, lon, country }
   */
  const loadWeatherForLocation = useCallback(
    async (location) => {
      if (!location?.lat || !location?.lon) return;

      // Reset selected date when new location is loaded
      setSelectedDate(null);

      // Save as last location
      setLastLocation(location);

      // Add to recent searches
      addRecentSearch(location);

      // Fetch weather data
      await weather.fetchWeather(location.lat, location.lon, units);
    },
    [weather.fetchWeather, units, setLastLocation, addRecentSearch]
  );

  /**
   * Refresh current location's weather (e.g., after unit change)
   */
  const refreshWeather = useCallback(async () => {
    if (!lastLocation?.lat || !lastLocation?.lon) return;
    await weather.fetchWeather(lastLocation.lat, lastLocation.lon, units);
  }, [weather.fetchWeather, lastLocation, units]);

  // Re-fetch when units change
  useEffect(() => {
    if (lastLocation?.lat && lastLocation?.lon && weather.current) {
      weather.fetchWeather(lastLocation.lat, lastLocation.lon, units);
    }
  }, [units]); // eslint-disable-line react-hooks/exhaustive-deps

  // Load last location on mount
  useEffect(() => {
    if (lastLocation?.lat && lastLocation?.lon) {
      weather.fetchWeather(lastLocation.lat, lastLocation.lon, units);
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const value = {
    ...weather,
    loadWeatherForLocation,
    refreshWeather,
    location: lastLocation,
    selectedDate,
    setSelectedDate,
  };

  return (
    <WeatherContext.Provider value={value}>
      {children}
    </WeatherContext.Provider>
  );
}
