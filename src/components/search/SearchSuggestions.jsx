// ========================================
// WeatherPulse — Search Suggestions
// ========================================

import { MapPin } from 'lucide-react';

export default function SearchSuggestions({ suggestions, activeIndex, onSelect }) {
  if (!suggestions?.length) return null;

  return (
    <div className="search-suggestions" role="listbox" aria-label="City suggestions">
      {suggestions.map((item, index) => (
        <button
          key={`${item.lat}-${item.lon}`}
          className={`search-suggestion-item ${index === activeIndex ? 'active' : ''}`}
          onClick={() => onSelect(item)}
          onMouseEnter={() => {}} // Let CSS handle hover
          role="option"
          aria-selected={index === activeIndex}
          style={{ width: '100%', textAlign: 'left', background: 'none', cursor: 'pointer' }}
        >
          <MapPin size={14} style={{ color: 'var(--color-text-tertiary)', flexShrink: 0 }} />
          <div className="min-w-0 flex-1">
            <span
              className="text-sm font-medium block truncate"
              style={{ color: 'var(--color-text-primary)' }}
            >
              {item.name}
            </span>
            <span
              className="text-xs block truncate"
              style={{ color: 'var(--color-text-tertiary)' }}
            >
              {item.state ? `${item.state}, ` : ''}{item.country}
            </span>
          </div>
        </button>
      ))}
    </div>
  );
}
