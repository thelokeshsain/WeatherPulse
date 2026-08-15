// ========================================
// WeatherPulse — Daily Forecast
// ========================================

import { Calendar } from 'lucide-react';
import { useSettings } from '../../context/SettingsContext';
import { useWeatherContext } from '../../context/WeatherContext';
import { UNIT_LABELS } from '../../utils/constants';
import { formatDateString } from '../../utils/dateUtils';
import { getWeatherIconUrl } from '../../utils/weatherUtils';

export default function DailyForecast() {
  const { daily, selectedDate, setSelectedDate } = useWeatherContext();
  const { units } = useSettings();

  if (!daily?.length) return null;

  const unitLabel = UNIT_LABELS[units];

  // Find global min/max for temperature bar scaling
  const allTemps = daily.flatMap(d => [d.tempMin, d.tempMax]);
  const globalMin = Math.min(...allTemps);
  const globalMax = Math.max(...allTemps);
  const range = globalMax - globalMin || 1;

  const handleSelectDay = (dateStr) => {
    // Toggle: if already selected, reset to null (next 24h)
    if (selectedDate === dateStr) {
      setSelectedDate(null);
    } else {
      setSelectedDate(dateStr);
    }
  };

  return (
    <div className="glass-card-static p-4 sm:p-5 animate-slide-up" style={{ animationDelay: '120ms' }}>
      <div className="flex items-center justify-between mb-4">
        <h3
          className="text-sm font-semibold uppercase tracking-wider flex items-center gap-2"
          style={{ color: 'var(--color-text-tertiary)', fontFamily: 'var(--font-heading)' }}
        >
          <Calendar size={14} />
          {daily.length}-Day Forecast
        </h3>
        {selectedDate && (
          <button
            onClick={() => setSelectedDate(null)}
            className="text-xs px-2 py-0.5 rounded-lg transition-colors cursor-pointer"
            style={{
              background: 'var(--color-surface-2)',
              color: 'var(--color-accent-primary)',
              border: '1px solid var(--color-border)',
            }}
          >
            Show All / 24h
          </button>
        )}
      </div>

      <div className="space-y-1.5" role="listbox" aria-label="Daily Forecast">
        {daily.map((day) => {
          const isSelected = selectedDate === day.date;
          const lowPos = ((day.tempMin - globalMin) / range) * 100;
          const highPos = ((day.tempMax - globalMin) / range) * 100;
          const barWidth = highPos - lowPos;

          return (
            <button
              key={day.date}
              onClick={() => handleSelectDay(day.date)}
              className="w-full flex items-center gap-2 sm:gap-3 py-2 sm:py-2.5 px-2 sm:px-3 rounded-xl transition-all text-left focus:outline-none cursor-pointer group"
              style={{
                background: isSelected ? 'rgba(99, 102, 241, 0.12)' : 'transparent',
                border: isSelected ? '1px solid var(--color-accent-primary)' : '1px solid transparent',
                boxShadow: isSelected ? '0 0 15px rgba(99, 102, 241, 0.15)' : 'none',
              }}
              role="option"
              aria-selected={isSelected}
              title={`Click to view hourly forecast for ${formatDateString(day.date)}`}
            >
              {/* Day Name */}
              <span
                className="text-xs sm:text-sm font-medium w-16 sm:w-24 flex-shrink-0 truncate transition-colors"
                style={{
                  color: isSelected ? 'var(--color-accent-primary)' : 'var(--color-text-primary)',
                  fontWeight: isSelected ? 600 : 500,
                }}
              >
                {formatDateString(day.date)}
              </span>

              {/* Icon */}
              <img
                src={getWeatherIconUrl(day.icon)}
                alt={day.condition}
                width={32}
                height={32}
                className="w-8 h-8 flex-shrink-0 group-hover:scale-110 transition-transform"
              />

              {/* Precipitation */}
              <span
                className="text-xs w-8 sm:w-10 flex-shrink-0 text-right font-medium"
                style={{ color: day.pop > 0 ? 'var(--weather-rain)' : 'transparent' }}
              >
                {day.pop > 0 ? `${Math.round(day.pop * 100)}%` : ''}
              </span>

              {/* Low temp */}
              <span
                className="text-xs sm:text-sm w-8 sm:w-10 text-right flex-shrink-0"
                style={{ color: 'var(--color-text-tertiary)' }}
              >
                {Math.round(day.tempMin)}°
              </span>

              {/* Temperature bar */}
              <div className="flex-1 min-w-[60px] hidden sm:block">
                <div className="temp-bar-track">
                  <div
                    className="temp-bar-fill"
                    style={{
                      marginLeft: `${lowPos}%`,
                      width: `${Math.max(barWidth, 4)}%`,
                    }}
                  />
                </div>
              </div>

              {/* High temp */}
              <span
                className="text-xs sm:text-sm font-semibold w-8 sm:w-10 text-right flex-shrink-0"
                style={{ color: isSelected ? 'var(--color-accent-primary)' : 'var(--color-text-primary)' }}
              >
                {Math.round(day.tempMax)}°
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
