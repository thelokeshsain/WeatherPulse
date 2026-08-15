import { useMemo } from 'react';
import { Clock, RotateCcw } from 'lucide-react';
import { useSettings } from '../../context/SettingsContext';
import { useWeatherContext } from '../../context/WeatherContext';
import { UNIT_LABELS } from '../../utils/constants';
import { formatTimeShort, formatDateString, isCurrentHour } from '../../utils/dateUtils';
import { getWeatherIconUrl, extractHourlyForDate } from '../../utils/weatherUtils';

export default function HourlyForecast() {
  const { forecastRaw, current, selectedDate, setSelectedDate } = useWeatherContext();
  const { units } = useSettings();

  const timezone = current?.timezone || 0;

  const activeHourly = useMemo(() => {
    return extractHourlyForDate(forecastRaw?.list, selectedDate, timezone);
  }, [forecastRaw, selectedDate, timezone]);

  if (!activeHourly?.length) return null;

  const unitLabel = UNIT_LABELS[units];

  return (
    <div className="glass-card-static p-4 sm:p-5 animate-slide-up" style={{ animationDelay: '60ms' }}>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2 flex-wrap">
          <h3
            className="text-sm font-semibold uppercase tracking-wider flex items-center gap-2"
            style={{ color: 'var(--color-text-tertiary)', fontFamily: 'var(--font-heading)' }}
          >
            <Clock size={14} />
            Hourly Forecast
          </h3>
          {selectedDate ? (
            <span
              className="text-xs font-semibold px-2.5 py-0.5 rounded-full"
              style={{
                background: 'rgba(99, 102, 241, 0.15)',
                color: 'var(--color-accent-primary)',
                border: '1px solid rgba(99, 102, 241, 0.3)',
              }}
            >
              {formatDateString(selectedDate)}
            </span>
          ) : (
            <span
              className="text-xs font-medium px-2 py-0.5 rounded-md"
              style={{
                background: 'var(--color-surface-2)',
                color: 'var(--color-text-tertiary)',
              }}
            >
              Next 24 Hours
            </span>
          )}
        </div>

        {selectedDate && (
          <button
            onClick={() => setSelectedDate(null)}
            className="inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-lg transition-all hover:scale-105 cursor-pointer"
            style={{
              background: 'var(--color-surface-2)',
              color: 'var(--color-accent-primary)',
              border: '1px solid var(--color-border)',
            }}
            title="Reset to next 24 hours"
          >
            <RotateCcw size={12} />
            <span>Next 24h</span>
          </button>
        )}
      </div>

      <div className="scroll-container">
        {activeHourly.map((item, index) => {
          const isCurrent = !selectedDate && index === 0;

          return (
            <div
              key={item.dt}
              className="flex flex-col items-center gap-1.5 px-3 py-3 rounded-xl transition-all"
              style={{
                background: isCurrent ? 'rgba(99, 102, 241, 0.12)' : 'var(--color-surface-1)',
                border: isCurrent ? '1px solid var(--color-accent-primary)' : '1px solid var(--color-border)',
                minWidth: '68px',
              }}
            >
              <span
                className="text-xs font-medium"
                style={{ color: isCurrent ? 'var(--color-accent-primary)' : 'var(--color-text-tertiary)' }}
              >
                {isCurrent ? 'Now' : formatTimeShort(item.dt, timezone)}
              </span>

              <img
                src={getWeatherIconUrl(item.icon)}
                alt={item.description}
                width={36}
                height={36}
                className="w-9 h-9"
              />

              <span
                className="text-sm font-semibold"
                style={{ color: 'var(--color-text-primary)' }}
              >
                {Math.round(item.temp)}{unitLabel.temp}
              </span>

              <span
                className="text-xs font-medium"
                style={{ color: item.pop > 0 ? 'var(--weather-rain)' : 'transparent' }}
              >
                {item.pop > 0 ? `${item.pop}%` : '•'}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
