// ========================================
// WeatherPulse — useWeather Hook
// ========================================

import { useState, useCallback, useRef } from 'react';
import {
  fetchCurrentWeather,
  fetchForecast,
  fetchAirQuality,
} from '../services/weatherApi';
import { groupForecastByDay, extractHourlyForecast } from '../utils/weatherUtils';

/**
 * Central hook for managing all weather data.
 * Fetches current weather, forecast, and air quality in parallel.
 */
export function useWeather() {
  const [current, setCurrent] = useState(null);
  const [hourly, setHourly] = useState([]);
  const [daily, setDaily] = useState([]);
  const [airQuality, setAirQuality] = useState(null);
  const [forecastRaw, setForecastRaw] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const abortControllerRef = useRef(null);

  /**
   * Fetch all weather data for given coordinates
   */
  const fetchWeather = useCallback(async (lat, lon, units = 'metric') => {
    // Cancel any in-flight requests
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
    abortControllerRef.current = new AbortController();

    setLoading(true);
    setError(null);

    try {
      // Fetch all data in parallel
      const [currentData, forecastData, aqiData] = await Promise.all([
        fetchCurrentWeather(lat, lon, units),
        fetchForecast(lat, lon, units),
        fetchAirQuality(lat, lon),
      ]);

      setCurrent(currentData);
      setAirQuality(aqiData);

      if (forecastData?.list) {
        setForecastRaw(forecastData);
        const hourlyData = extractHourlyForecast(forecastData.list);
        const dailyData = groupForecastByDay(forecastData.list);
        setHourly(hourlyData);
        setDaily(dailyData);
      }
    } catch (err) {
      if (err.name !== 'AbortError') {
        setError(err.message || 'Failed to fetch weather data');
      }
    } finally {
      setLoading(false);
    }
  }, []);

  /**
   * Clear all weather data
   */
  const clearWeather = useCallback(() => {
    setCurrent(null);
    setHourly([]);
    setDaily([]);
    setAirQuality(null);
    setForecastRaw(null);
    setError(null);
  }, []);

  /**
   * Dismiss error
   */
  const clearError = useCallback(() => setError(null), []);

  return {
    current,
    hourly,
    daily,
    airQuality,
    forecastRaw,
    loading,
    error,
    fetchWeather,
    clearWeather,
    clearError,
  };
}
