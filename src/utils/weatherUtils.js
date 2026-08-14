// ========================================
// WeatherPulse — Weather Utilities
// ========================================

import { MS_TO_KMH, MS_TO_MPH, WIND_DIRECTIONS, AQI_LEVELS } from './constants';

/**
 * Convert wind speed from m/s to the user's preferred unit
 */
export function convertWindSpeed(speedMs, unit = 'metric') {
  if (speedMs == null) return null;
  if (unit === 'imperial') {
    return (speedMs * MS_TO_MPH).toFixed(1);
  }
  return (speedMs * MS_TO_KMH).toFixed(1);
}

/**
 * Get wind direction label from degrees
 */
export function getWindDirection(degrees) {
  if (degrees == null) return 'N/A';
  const index = Math.round(degrees / 22.5) % 16;
  return WIND_DIRECTIONS[index];
}

/**
 * Convert visibility from meters to km or miles
 */
export function convertVisibility(meters, unit = 'metric') {
  if (meters == null) return null;
  if (unit === 'imperial') {
    return (meters / 1609.34).toFixed(1);
  }
  return (meters / 1000).toFixed(1);
}

/**
 * Get AQI level information
 */
export function getAqiLevel(aqi) {
  const level = AQI_LEVELS.find(l => aqi <= l.max);
  return level || AQI_LEVELS[AQI_LEVELS.length - 1];
}

/**
 * Get weather condition key from API main string
 */
export function getWeatherCondition(main) {
  if (!main) return 'clear';
  return main.toLowerCase();
}

/**
 * Determine if it's currently nighttime based on sunrise/sunset
 */
export function isNightTime(currentTime, sunrise, sunset) {
  if (!sunrise || !sunset) return false;
  return currentTime < sunrise || currentTime > sunset;
}

/**
 * Get atmosphere class name based on weather condition and time
 */
export function getAtmosphereClass(condition, isNight) {
  if (isNight) return 'weather-atmosphere--night';
  const conditionMap = {
    clear: 'weather-atmosphere--clear',
    clouds: 'weather-atmosphere--clouds',
    rain: 'weather-atmosphere--rain',
    drizzle: 'weather-atmosphere--rain',
    snow: 'weather-atmosphere--snow',
    thunderstorm: 'weather-atmosphere--thunderstorm',
    mist: 'weather-atmosphere--mist',
    fog: 'weather-atmosphere--mist',
    haze: 'weather-atmosphere--mist',
    smoke: 'weather-atmosphere--mist',
    dust: 'weather-atmosphere--mist',
  };
  return conditionMap[condition] || 'weather-atmosphere--clear';
}

/**
 * Calculate day length from sunrise and sunset timestamps
 */
export function calculateDayLength(sunrise, sunset) {
  if (!sunrise || !sunset) return null;
  const diff = sunset - sunrise;
  const hours = Math.floor(diff / 3600);
  const minutes = Math.floor((diff % 3600) / 60);
  return { hours, minutes };
}

/**
 * Calculate sun position (0-1) in the daylight arc
 */
export function calculateSunPosition(currentTime, sunrise, sunset) {
  if (!sunrise || !sunset || currentTime < sunrise || currentTime > sunset) return null;
  return (currentTime - sunrise) / (sunset - sunrise);
}

/**
 * Group 5-day/3-hour forecast data into daily summaries
 */
export function groupForecastByDay(forecastList) {
  if (!forecastList?.length) return [];

  const days = {};

  forecastList.forEach((item) => {
    const date = new Date(item.dt * 1000);
    const key = date.toISOString().split('T')[0];

    if (!days[key]) {
      days[key] = {
        date: key,
        dt: item.dt,
        temps: [],
        conditions: [],
        icons: [],
        humidity: [],
        pop: [],
        wind: [],
      };
    }

    days[key].temps.push(item.main.temp);
    days[key].conditions.push(item.weather[0].main);
    days[key].icons.push(item.weather[0].icon);
    days[key].humidity.push(item.main.humidity);
    days[key].pop.push(item.pop || 0);
    days[key].wind.push(item.wind.speed);
  });

  return Object.values(days).map((day) => {
    // Find the most common weather condition
    const conditionCounts = {};
    day.conditions.forEach(c => {
      conditionCounts[c] = (conditionCounts[c] || 0) + 1;
    });
    const dominantCondition = Object.keys(conditionCounts).reduce((a, b) =>
      conditionCounts[a] > conditionCounts[b] ? a : b
    );

    // Find the icon for the dominant condition (prefer daytime icons)
    const dayIcons = day.icons.filter(i => i.endsWith('d'));
    const bestIcon = dayIcons.length > 0 ? dayIcons[0] : day.icons[0];

    return {
      date: day.date,
      dt: day.dt,
      tempMax: Math.max(...day.temps),
      tempMin: Math.min(...day.temps),
      condition: dominantCondition,
      conditionKey: dominantCondition.toLowerCase(),
      icon: bestIcon,
      humidity: Math.round(day.humidity.reduce((a, b) => a + b, 0) / day.humidity.length),
      pop: Math.max(...day.pop),
      windSpeed: Math.max(...day.wind),
    };
  }).slice(0, 7); // Max 7 days
}

/**
 * Helper to map a raw 3-hour forecast item to our standard hourly object
 */
export function formatHourlyItem(item) {
  return {
    dt: item.dt,
    temp: item.main.temp,
    feelsLike: item.main.feels_like,
    condition: item.weather[0].main.toLowerCase(),
    description: item.weather[0].description,
    icon: item.weather[0].icon,
    pop: Math.round((item.pop || 0) * 100),
    humidity: item.main.humidity,
    windSpeed: item.wind.speed,
  };
}

/**
 * Extract hourly forecast items from 5-day/3-hour data
 * Returns ~24 hours of data
 */
export function extractHourlyForecast(forecastList) {
  if (!forecastList?.length) return [];
  // 3-hour intervals × 8 = 24 hours
  return forecastList.slice(0, 8).map(formatHourlyItem);
}

/**
 * Extract hourly forecast items for a specific date (YYYY-MM-DD)
 * or the next 24 hours if dateStr is null
 */
export function extractHourlyForDate(forecastList, dateStr, timezone = 0) {
  if (!forecastList?.length) return [];
  if (!dateStr) return extractHourlyForecast(forecastList);

  const filtered = forecastList.filter((item) => {
    const d = new Date((item.dt + timezone) * 1000);
    return d.toISOString().split('T')[0] === dateStr;
  });

  if (filtered.length > 0) {
    return filtered.map(formatHourlyItem);
  }

  // Fallback: match by local date
  const fallback = forecastList.filter((item) => {
    const d = new Date(item.dt * 1000);
    return d.toISOString().split('T')[0] === dateStr;
  });

  if (fallback.length > 0) {
    return fallback.map(formatHourlyItem);
  }

  return extractHourlyForecast(forecastList);
}

/**
 * Get OpenWeather icon URL
 */
export function getWeatherIconUrl(iconCode, size = '2x') {
  return `https://openweathermap.org/img/wn/${iconCode}@${size}.png`;
}

/**
 * Calculate the temperature range for temp bar visualization
 */
export function getTempBarPosition(temp, globalMin, globalMax) {
  if (globalMax === globalMin) return { left: 0, width: 100 };
  const range = globalMax - globalMin;
  const left = ((temp - globalMin) / range) * 100;
  return left;
}
