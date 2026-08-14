// ========================================
// WeatherPulse — Weather Background Atmosphere
// ========================================

import { getAtmosphereClass, isNightTime } from '../../utils/weatherUtils';

export default function WeatherBackground({ condition, sunrise, sunset, dt }) {
  const isNight = isNightTime(dt, sunrise, sunset);
  const className = getAtmosphereClass(condition, isNight);

  return <div className={`weather-atmosphere ${className}`} aria-hidden="true" />;
}
