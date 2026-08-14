// ========================================
// WeatherPulse — Error State
// ========================================

import { AlertTriangle, RefreshCw, Search } from 'lucide-react';

export default function ErrorState({ message, onRetry, onSearchFocus }) {
  return (
    <div className="flex items-center justify-center min-h-[40vh] px-4">
      <div className="text-center max-w-md w-full animate-fade-in">
        <div
          className="mx-auto mb-5 w-16 h-16 rounded-full flex items-center justify-center"
          style={{ background: 'rgba(239, 68, 68, 0.1)' }}
        >
          <AlertTriangle size={28} style={{ color: 'var(--color-error)' }} />
        </div>

        <h3
          className="text-xl font-bold mb-2"
          style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-text-primary)' }}
        >
          Unable to load weather
        </h3>

        <p
          className="text-sm mb-6 leading-relaxed"
          style={{ color: 'var(--color-text-secondary)' }}
        >
          {message || 'Something went wrong while fetching weather data. Please try again.'}
        </p>

        <div className="flex gap-3 justify-center flex-wrap">
          {onRetry && (
            <button
              onClick={onRetry}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium text-sm transition-all hover:scale-[1.02] active:scale-[0.98]"
              style={{
                background: 'var(--gradient-accent)',
                color: 'white',
                border: 'none',
                cursor: 'pointer',
              }}
              aria-label="Retry loading weather data"
            >
              <RefreshCw size={16} />
              Try Again
            </button>
          )}
          {onSearchFocus && (
            <button
              onClick={onSearchFocus}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium text-sm transition-all"
              style={{
                background: 'var(--color-surface-2)',
                color: 'var(--color-text-primary)',
                border: '1px solid var(--color-border)',
                cursor: 'pointer',
              }}
              aria-label="Search for a different location"
            >
              <Search size={16} />
              Try Another City
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
