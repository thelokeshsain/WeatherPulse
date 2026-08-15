// ========================================
// WeatherPulse — Current Weather Hero Card
// ========================================

import {
  MapPin, Star, Sunrise, Sunset,
  Thermometer, ArrowUp, ArrowDown,
} from 'lucide-react';
import { useSettings } from '../../context/SettingsContext';
import { UNIT_LABELS } from '../../utils/constants';
import { formatTime, formatLastUpdated } from '../../utils/dateUtils';
import { getWeatherIconUrl } from '../../utils/weatherUtils';

export default function CurrentWeather({ data }) {
  const { units, isFavorite, addFavorite, removeFavorite } = useSettings();

  if (!data) return null;

  const unitLabel = UNIT_LABELS[units];
  const favorited = isFavorite({ lat: data.lat, lon: data.lon });

  const locationObj = {
    name: data.city,
    lat: data.lat,
    lon: data.lon,
    country: data.country,
  };

  const toggleFav = () => {
    if (favorited) removeFavorite(locationObj);
    else addFavorite(locationObj);
  };

  return (
    <div className="glass-card-static p-4 sm:p-6 md:p-8 animate-slide-up">
      <div className="flex flex-col lg:flex-row items-center gap-6 lg:gap-10">
        {/* Left: Main Info */}
        <div className="flex-1 w-full text-center lg:text-left">
          {/* Location */}
          <div className="flex items-center justify-center lg:justify-start gap-2 mb-3">
            <MapPin size={16} style={{ color: 'var(--color-text-tertiary)' }} />
            <h2
              className="text-lg sm:text-xl font-semibold truncate"
              style={{ color: 'var(--color-text-primary)', fontFamily: 'var(--font-heading)' }}
            >
              {data.city}
              {data.country && (
                <span
                  className="text-sm font-normal ml-1"
                  style={{ color: 'var(--color-text-tertiary)' }}
                >
                  , {data.country}
                </span>
              )}
            </h2>
            <button
              onClick={toggleFav}
              className="ml-1 transition-all hover:scale-110 active:scale-90"
              style={{
                color: favorited ? '#f59e0b' : 'var(--color-text-tertiary)',
                cursor: 'pointer',
                background: 'none',
                border: 'none',
              }}
              aria-label={favorited ? 'Remove from favorites' : 'Add to favorites'}
            >
              <Star size={18} fill={favorited ? '#f59e0b' : 'none'} />
            </button>
          </div>

          {/* Temperature */}
          <div className="mb-2">
            <span
              className="text-5xl sm:text-6xl lg:text-8xl font-extrabold tracking-tight leading-none"
              style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-text-primary)' }}
            >
              {Math.round(data.temp)}
              <span className="text-3xl sm:text-4xl font-semibold align-top">{unitLabel.temp}</span>
            </span>
          </div>

          {/* Description */}
          <p
            className="text-base sm:text-lg capitalize mb-1"
            style={{ color: 'var(--color-text-secondary)' }}
          >
            {data.description}
          </p>

          {/* Feels like */}
          <p className="text-sm" style={{ color: 'var(--color-text-tertiary)' }}>
            Feels like {Math.round(data.feelsLike)}{unitLabel.temp}
          </p>
        </div>

        {/* Center: Weather Icon */}
        <div className="flex-shrink-0 relative">
          <div
            className="absolute inset-0 rounded-full blur-2xl scale-125 opacity-30"
            style={{ background: 'var(--color-accent-primary)' }}
            aria-hidden="true"
          />
          <img
            src={getWeatherIconUrl(data.icon, '4x')}
            alt={data.description}
            width={120}
            height={120}
            className="relative w-24 h-24 sm:w-28 sm:h-28 lg:w-32 lg:h-32 drop-shadow-lg"
          />
        </div>

        {/* Right: Quick Stats */}
        <div className="flex-1 w-full">
          <div className="grid grid-cols-2 gap-3">
            {/* High / Low */}
            <QuickStat
              icon={<div className="flex items-center gap-0.5"><ArrowUp size={14} style={{color: '#ef4444'}} /><ArrowDown size={14} style={{color: '#3b82f6'}} /></div>}
              label="High / Low"
              value={`${Math.round(data.tempMax)}° / ${Math.round(data.tempMin)}°`}
            />

            {/* Humidity */}
            <QuickStat
              icon={<Thermometer size={16} style={{color: '#f97316'}} />}
              label="Humidity"
              value={`${data.humidity}%`}
            />

            {/* Sunrise */}
            <QuickStat
              icon={<Sunrise size={16} style={{color: '#f59e0b'}} />}
              label="Sunrise"
              value={formatTime(data.sunrise, data.timezone)}
            />

            {/* Sunset */}
            <QuickStat
              icon={<Sunset size={16} style={{color: '#8b5cf6'}} />}
              label="Sunset"
              value={formatTime(data.sunset, data.timezone)}
            />
          </div>

          {/* Last Updated */}
          <p
            className="text-xs mt-3 text-center lg:text-left"
            style={{ color: 'var(--color-text-tertiary)' }}
          >
            Updated {formatLastUpdated(data.fetchedAt)}
          </p>
        </div>
      </div>
    </div>
  );
}

function QuickStat({ icon, label, value }) {
  return (
    <div
      className="rounded-xl p-3 flex items-center gap-2.5"
      style={{
        background: 'var(--color-surface-1)',
        border: '1px solid var(--color-border)',
      }}
    >
      <div className="flex-shrink-0">{icon}</div>
      <div className="min-w-0">
        <p className="text-xs truncate" style={{ color: 'var(--color-text-tertiary)' }}>{label}</p>
        <p className="text-sm font-semibold truncate" style={{ color: 'var(--color-text-primary)' }}>{value}</p>
      </div>
    </div>
  );
}
