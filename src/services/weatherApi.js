// ========================================
// WeatherPulse — Weather API Service
// ========================================

import { API_BASE_URL, API_KEY, ENDPOINTS, CACHE_DURATION } from '../utils/constants';

// Simple in-memory cache
const cache = new Map();

function getCacheKey(endpoint, params) {
  return `${endpoint}:${JSON.stringify(params)}`;
}

function getCached(key) {
  const entry = cache.get(key);
  if (!entry) return null;
  if (Date.now() - entry.timestamp > CACHE_DURATION) {
    cache.delete(key);
    return null;
  }
  return entry.data;
}

function setCache(key, data) {
  cache.set(key, { data, timestamp: Date.now() });
  // Prune old entries
  if (cache.size > 50) {
    const oldest = cache.keys().next().value;
    cache.delete(oldest);
  }
}

/**
 * Generic fetch wrapper with error handling
 */
async function apiFetch(endpoint, params = {}) {
  const url = new URL(`${API_BASE_URL}${endpoint}`);
  url.searchParams.set('appid', API_KEY);
  Object.entries(params).forEach(([k, v]) => {
    if (v != null) url.searchParams.set(k, v);
  });

  const cacheKey = getCacheKey(endpoint, params);
  const cached = getCached(cacheKey);
  if (cached) return cached;

  const response = await fetch(url.toString());

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    const message = errorData.message || getErrorMessage(response.status);
    const error = new Error(message);
    error.status = response.status;
    error.code = errorData.cod;
    throw error;
  }

  const data = await response.json();
  setCache(cacheKey, data);
  return data;
}

/**
 * Get human-readable error message from HTTP status
 */
function getErrorMessage(status) {
  switch (status) {
    case 400: return 'Invalid request. Please check your search.';
    case 401: return 'API key is invalid. Please check configuration.';
    case 404: return 'Location not found. Try a different search.';
    case 429: return 'Too many requests. Please wait a moment.';
    case 500:
    case 502:
    case 503: return 'Weather service is temporarily unavailable.';
    default: return 'Something went wrong. Please try again.';
  }
}

// ========================================
// Public API Methods
// ========================================

/**
 * Fetch current weather data by coordinates
 */
export async function fetchCurrentWeather(lat, lon, units = 'metric') {
  const data = await apiFetch(ENDPOINTS.CURRENT_WEATHER, { lat, lon, units });

  return {
    city: data.name,
    country: data.sys?.country,
    lat: data.coord?.lat,
    lon: data.coord?.lon,
    temp: data.main.temp,
    feelsLike: data.main.feels_like,
    tempMin: data.main.temp_min,
    tempMax: data.main.temp_max,
    humidity: data.main.humidity,
    pressure: data.main.pressure,
    visibility: data.visibility,
    windSpeed: data.wind?.speed,
    windDeg: data.wind?.deg,
    windGust: data.wind?.gust,
    clouds: data.clouds?.all,
    rain1h: data.rain?.['1h'],
    snow1h: data.snow?.['1h'],
    condition: data.weather[0]?.main?.toLowerCase(),
    conditionId: data.weather[0]?.id,
    description: data.weather[0]?.description,
    icon: data.weather[0]?.icon,
    sunrise: data.sys?.sunrise,
    sunset: data.sys?.sunset,
    timezone: data.timezone,
    dt: data.dt,
    fetchedAt: Date.now(),
  };
}

/**
 * Fetch current weather data by city name
 */
export async function fetchWeatherByCity(city, units = 'metric') {
  const data = await apiFetch(ENDPOINTS.CURRENT_WEATHER, { q: city, units });

  return {
    city: data.name,
    country: data.sys?.country,
    lat: data.coord?.lat,
    lon: data.coord?.lon,
    temp: data.main.temp,
    feelsLike: data.main.feels_like,
    tempMin: data.main.temp_min,
    tempMax: data.main.temp_max,
    humidity: data.main.humidity,
    pressure: data.main.pressure,
    visibility: data.visibility,
    windSpeed: data.wind?.speed,
    windDeg: data.wind?.deg,
    windGust: data.wind?.gust,
    clouds: data.clouds?.all,
    rain1h: data.rain?.['1h'],
    snow1h: data.snow?.['1h'],
    condition: data.weather[0]?.main?.toLowerCase(),
    conditionId: data.weather[0]?.id,
    description: data.weather[0]?.description,
    icon: data.weather[0]?.icon,
    sunrise: data.sys?.sunrise,
    sunset: data.sys?.sunset,
    timezone: data.timezone,
    dt: data.dt,
    fetchedAt: Date.now(),
  };
}

/**
 * Fetch 5-day/3-hour forecast by coordinates
 */
export async function fetchForecast(lat, lon, units = 'metric') {
  const data = await apiFetch(ENDPOINTS.FORECAST, { lat, lon, units });
  return {
    list: data.list,
    city: data.city,
  };
}

/**
 * Fetch air quality data
 */
export async function fetchAirQuality(lat, lon) {
  try {
    const data = await apiFetch(ENDPOINTS.AIR_POLLUTION, { lat, lon });
    const item = data.list?.[0];
    if (!item) return null;

    return {
      aqi: item.main?.aqi,
      co: item.components?.co,
      no: item.components?.no,
      no2: item.components?.no2,
      o3: item.components?.o3,
      so2: item.components?.so2,
      pm2_5: item.components?.pm2_5,
      pm10: item.components?.pm10,
      nh3: item.components?.nh3,
    };
  } catch {
    // Air quality may not be available; return null
    return null;
  }
}

/**
 * Clear the API cache
 */
export function clearCache() {
  cache.clear();
}
