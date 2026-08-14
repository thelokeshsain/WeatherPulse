// ========================================
// WeatherPulse — Empty State
// ========================================

import { Cloud, Search, MapPin } from 'lucide-react';

export default function EmptyState({ onSearchFocus }) {
  return (
    <div className="flex items-center justify-center min-h-[60vh] px-4">
      <div className="text-center max-w-md w-full animate-fade-in">
        <div
          className="mx-auto mb-6 w-24 h-24 rounded-full flex items-center justify-center"
          style={{ background: 'var(--color-surface-2)' }}
        >
          <Cloud size={44} style={{ color: 'var(--color-accent-primary)' }} />
        </div>

        <h2
          className="text-2xl sm:text-3xl font-bold mb-3"
          style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-text-primary)' }}
        >
          Welcome to WeatherPulse
        </h2>

        <p
          className="text-base mb-8 leading-relaxed"
          style={{ color: 'var(--color-text-secondary)' }}
        >
          Search for any city or use your current location to get real-time weather
          updates with beautiful visualizations.
        </p>

        <div className="flex gap-3 justify-center flex-wrap">
          <button
            onClick={onSearchFocus}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm transition-all hover:scale-[1.02] active:scale-[0.98]"
            style={{
              background: 'var(--gradient-accent)',
              color: 'white',
              border: 'none',
              cursor: 'pointer',
            }}
            aria-label="Search for a city"
          >
            <Search size={18} />
            Search a City
          </button>
        </div>

        <div
          className="mt-10 flex items-center justify-center gap-6 text-xs"
          style={{ color: 'var(--color-text-tertiary)' }}
        >
          <span className="flex items-center gap-1.5">
            <MapPin size={12} />
            Real-time data
          </span>
          <span>•</span>
          <span>5-day forecast</span>
          <span>•</span>
          <span>Air quality</span>
        </div>
      </div>
    </div>
  );
}
