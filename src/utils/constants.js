// ========================================
// WeatherPulse — Application Constants
// ========================================

export const API_BASE_URL = 'https://api.openweathermap.org';
export const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;

// API Endpoints
export const ENDPOINTS = {
  CURRENT_WEATHER: '/data/2.5/weather',
  FORECAST: '/data/2.5/forecast',
  AIR_POLLUTION: '/data/2.5/air_pollution',
  GEOCODING: '/geo/1.0/direct',
  REVERSE_GEOCODING: '/geo/1.0/reverse',
};

// Units
export const UNITS = {
  METRIC: 'metric',
  IMPERIAL: 'imperial',
};

export const UNIT_LABELS = {
  metric: {
    temp: '°C',
    wind: 'km/h',
    visibility: 'km',
    pressure: 'hPa',
    precipitation: 'mm',
  },
  imperial: {
    temp: '°F',
    wind: 'mph',
    visibility: 'mi',
    pressure: 'hPa',
    precipitation: 'in',
  },
};

// Wind speed conversion factor (m/s → km/h)
export const MS_TO_KMH = 3.6;
// Wind speed conversion factor (m/s → mph)
export const MS_TO_MPH = 2.237;

// Cache duration in milliseconds (5 minutes)
export const CACHE_DURATION = 5 * 60 * 1000;

// Debounce delay for search input (ms)
export const SEARCH_DEBOUNCE_MS = 350;

// Max stored items
export const MAX_RECENT_SEARCHES = 8;
export const MAX_FAVORITES = 10;

// AQI levels
export const AQI_LEVELS = [
  { max: 1, label: 'Good', color: '#22c55e', description: 'Air quality is satisfactory' },
  { max: 2, label: 'Fair', color: '#84cc16', description: 'Acceptable air quality' },
  { max: 3, label: 'Moderate', color: '#eab308', description: 'May affect sensitive groups' },
  { max: 4, label: 'Poor', color: '#f97316', description: 'Unhealthy for sensitive groups' },
  { max: 5, label: 'Very Poor', color: '#ef4444', description: 'Health alert: everyone affected' },
];

// Weather condition to icon mapping
export const WEATHER_CONDITIONS = {
  clear: { label: 'Clear', icon: 'Sun', lottie: 'sunny' },
  clouds: { label: 'Cloudy', icon: 'Cloud', lottie: 'cloudy' },
  rain: { label: 'Rain', icon: 'CloudRain', lottie: 'rain' },
  drizzle: { label: 'Drizzle', icon: 'CloudDrizzle', lottie: 'drizzle' },
  thunderstorm: { label: 'Thunderstorm', icon: 'Zap', lottie: 'thunder' },
  snow: { label: 'Snow', icon: 'CloudSnow', lottie: 'snow' },
  mist: { label: 'Mist', icon: 'CloudFog', lottie: 'fog' },
  smoke: { label: 'Smoke', icon: 'CloudFog', lottie: 'fog' },
  haze: { label: 'Haze', icon: 'CloudFog', lottie: 'fog' },
  dust: { label: 'Dust', icon: 'CloudFog', lottie: 'fog' },
  fog: { label: 'Fog', icon: 'CloudFog', lottie: 'fog' },
  tornado: { label: 'Tornado', icon: 'Wind', lottie: 'thunder' },
};

// Theme options
export const THEMES = {
  LIGHT: 'light',
  DARK: 'dark',
  SYSTEM: 'system',
};

// Local storage keys
export const STORAGE_KEYS = {
  THEME: 'weatherpulse-theme',
  UNITS: 'weatherpulse-units',
  FAVORITES: 'weatherpulse-favorites',
  RECENT_SEARCHES: 'weatherpulse-recent',
  LAST_LOCATION: 'weatherpulse-last-location',
  SOUND_ENABLED: 'weatherpulse-sound',
  CACHED_WEATHER: 'weatherpulse-cache',
};

// Wind directions
export const WIND_DIRECTIONS = [
  'N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE',
  'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW',
];

// Default location (fallback)
export const DEFAULT_LOCATION = {
  name: 'London',
  lat: 51.5074,
  lon: -0.1278,
  country: 'GB',
};
