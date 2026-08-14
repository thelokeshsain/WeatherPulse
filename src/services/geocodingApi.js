// ========================================
// WeatherPulse — Geocoding API Service
// ========================================

import { API_BASE_URL, API_KEY, ENDPOINTS } from '../utils/constants';

/**
 * Search for cities by name using OpenWeather Geocoding API
 * Returns up to 5 results with lat, lon, name, country
 */
export async function searchCities(query) {
  if (!query || query.trim().length < 2) return [];

  const url = new URL(`${API_BASE_URL}${ENDPOINTS.GEOCODING}`);
  url.searchParams.set('q', query.trim());
  url.searchParams.set('limit', '5');
  url.searchParams.set('appid', API_KEY);

  const response = await fetch(url.toString());

  if (!response.ok) {
    throw new Error('Failed to search locations');
  }

  const data = await response.json();

  // Deduplicate by lat/lon (rounded to 2 decimal places)
  const seen = new Set();
  return data
    .filter((item) => {
      const key = `${item.lat.toFixed(2)},${item.lon.toFixed(2)}`;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    })
    .map((item) => ({
      name: item.name,
      lat: item.lat,
      lon: item.lon,
      country: item.country,
      state: item.state || null,
      displayName: item.state
        ? `${item.name}, ${item.state}, ${item.country}`
        : `${item.name}, ${item.country}`,
    }));
}

/**
 * Reverse geocode coordinates to get location name
 */
export async function reverseGeocode(lat, lon) {
  const url = new URL(`${API_BASE_URL}${ENDPOINTS.REVERSE_GEOCODING}`);
  url.searchParams.set('lat', lat);
  url.searchParams.set('lon', lon);
  url.searchParams.set('limit', '1');
  url.searchParams.set('appid', API_KEY);

  const response = await fetch(url.toString());

  if (!response.ok) {
    throw new Error('Failed to get location name');
  }

  const data = await response.json();
  if (!data.length) return null;

  const item = data[0];
  return {
    name: item.name,
    lat: item.lat,
    lon: item.lon,
    country: item.country,
    state: item.state || null,
    displayName: item.state
      ? `${item.name}, ${item.state}, ${item.country}`
      : `${item.name}, ${item.country}`,
  };
}
