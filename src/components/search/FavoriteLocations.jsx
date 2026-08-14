// ========================================
// WeatherPulse — Favorite Locations
// ========================================

import { Star, X } from 'lucide-react';
import { useSettings } from '../../context/SettingsContext';
import { useWeatherContext } from '../../context/WeatherContext';

export default function FavoriteLocations() {
  const { favorites, removeFavorite } = useSettings();
  const { loadWeatherForLocation } = useWeatherContext();

  if (!favorites?.length) return null;

  return (
    <div className="animate-fade-in">
      <h3
        className="text-xs font-semibold uppercase tracking-wider flex items-center gap-1.5 mb-3"
        style={{ color: 'var(--color-text-tertiary)' }}
      >
        <Star size={12} />
        Favorites
      </h3>

      <div className="flex flex-wrap gap-2">
        {favorites.map((loc) => (
          <div
            key={`${loc.lat}-${loc.lon}`}
            className="inline-flex items-center rounded-lg overflow-hidden transition-all hover:scale-[1.03]"
            style={{
              background: 'rgba(99, 102, 241, 0.08)',
              border: '1px solid rgba(99, 102, 241, 0.2)',
            }}
          >
            <button
              onClick={() => loadWeatherForLocation(loc)}
              className="px-3 py-1.5 text-xs font-medium"
              style={{
                color: 'var(--color-accent-primary)',
                cursor: 'pointer',
                background: 'none',
                border: 'none',
              }}
              aria-label={`View weather for ${loc.name}`}
            >
              {loc.name}
            </button>
            <button
              onClick={() => removeFavorite(loc)}
              className="px-1.5 py-1.5 transition-colors border-l"
              style={{
                color: 'var(--color-text-tertiary)',
                cursor: 'pointer',
                background: 'none',
                border: 'none',
                borderLeft: '1px solid rgba(99, 102, 241, 0.15)',
              }}
              aria-label={`Remove ${loc.name} from favorites`}
            >
              <X size={12} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
