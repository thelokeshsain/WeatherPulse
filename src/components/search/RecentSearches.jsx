// ========================================
// WeatherPulse — Recent Searches
// ========================================

import { Clock, X } from 'lucide-react';
import { useSettings } from '../../context/SettingsContext';
import { useWeatherContext } from '../../context/WeatherContext';

export default function RecentSearches() {
  const { recentSearches, clearRecentSearches } = useSettings();
  const { loadWeatherForLocation } = useWeatherContext();

  if (!recentSearches?.length) return null;

  return (
    <div className="animate-fade-in">
      <div className="flex items-center justify-between mb-3">
        <h3
          className="text-xs font-semibold uppercase tracking-wider flex items-center gap-1.5"
          style={{ color: 'var(--color-text-tertiary)' }}
        >
          <Clock size={12} />
          Recent
        </h3>
        <button
          onClick={clearRecentSearches}
          className="text-xs transition-colors"
          style={{
            color: 'var(--color-text-tertiary)',
            cursor: 'pointer',
            background: 'none',
            border: 'none',
          }}
          aria-label="Clear recent searches"
        >
          Clear
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        {recentSearches.map((loc) => (
          <button
            key={`${loc.lat}-${loc.lon}`}
            onClick={() => loadWeatherForLocation(loc)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all hover:scale-[1.03] active:scale-[0.97]"
            style={{
              background: 'var(--color-surface-2)',
              border: '1px solid var(--color-border)',
              color: 'var(--color-text-secondary)',
              cursor: 'pointer',
            }}
            aria-label={`Search ${loc.name}`}
          >
            {loc.name}
            {loc.country && (
              <span style={{ color: 'var(--color-text-tertiary)' }}>
                {loc.country}
              </span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
