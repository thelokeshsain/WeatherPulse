// ========================================
// WeatherPulse — Search Bar
// ========================================

import { useState, useRef, useEffect, useCallback } from 'react';
import { Search, X, MapPin, Loader2 } from 'lucide-react';
import { useDebounce } from '../../hooks/useDebounce';
import { useGeolocation } from '../../hooks/useGeolocation';
import { searchCities } from '../../services/geocodingApi';
import { reverseGeocode } from '../../services/geocodingApi';
import { useWeatherContext } from '../../context/WeatherContext';
import SearchSuggestions from './SearchSuggestions';
import { SEARCH_DEBOUNCE_MS } from '../../utils/constants';

export default function SearchBar({ inputRef: externalRef }) {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [searchLoading, setSearchLoading] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);

  const internalRef = useRef(null);
  const inputRef = externalRef || internalRef;
  const containerRef = useRef(null);

  const debouncedQuery = useDebounce(query, SEARCH_DEBOUNCE_MS);
  const geo = useGeolocation();
  const { loadWeatherForLocation } = useWeatherContext();

  // Fetch suggestions when debounced query changes
  useEffect(() => {
    if (debouncedQuery.length < 2) {
      setSuggestions([]);
      setShowSuggestions(false);
      return;
    }

    let cancelled = false;
    setSearchLoading(true);

    searchCities(debouncedQuery).then((results) => {
      if (!cancelled) {
        setSuggestions(results);
        setShowSuggestions(results.length > 0);
        setActiveIndex(-1);
        setSearchLoading(false);
      }
    }).catch(() => {
      if (!cancelled) {
        setSuggestions([]);
        setSearchLoading(false);
      }
    });

    return () => { cancelled = true; };
  }, [debouncedQuery]);

  // Handle geolocation result
  useEffect(() => {
    if (geo.location) {
      reverseGeocode(geo.location.lat, geo.location.lon).then((loc) => {
        if (loc) {
          selectLocation(loc);
        }
      }).catch(() => {});
    }
  }, [geo.location]); // eslint-disable-line react-hooks/exhaustive-deps

  // Close suggestions on outside click
  useEffect(() => {
    const handler = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const selectLocation = useCallback((location) => {
    setQuery('');
    setSuggestions([]);
    setShowSuggestions(false);
    setActiveIndex(-1);
    loadWeatherForLocation(location);
  }, [loadWeatherForLocation]);

  const handleKeyDown = (e) => {
    if (!showSuggestions) {
      if (e.key === 'Enter' && query.trim().length >= 2) {
        // Search immediately
        setSearchLoading(true);
        searchCities(query.trim()).then((results) => {
          if (results.length > 0) {
            selectLocation(results[0]);
          }
          setSearchLoading(false);
        }).catch(() => setSearchLoading(false));
      }
      return;
    }

    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setActiveIndex((prev) => Math.min(prev + 1, suggestions.length - 1));
        break;
      case 'ArrowUp':
        e.preventDefault();
        setActiveIndex((prev) => Math.max(prev - 1, -1));
        break;
      case 'Enter':
        e.preventDefault();
        if (activeIndex >= 0 && suggestions[activeIndex]) {
          selectLocation(suggestions[activeIndex]);
        } else if (suggestions.length > 0) {
          selectLocation(suggestions[0]);
        }
        break;
      case 'Escape':
        setShowSuggestions(false);
        setActiveIndex(-1);
        break;
    }
  };

  const clearQuery = () => {
    setQuery('');
    setSuggestions([]);
    setShowSuggestions(false);
    inputRef.current?.focus();
  };

  return (
    <div ref={containerRef} className="relative w-full max-w-lg min-w-0">
      <div
        className="flex items-center rounded-xl overflow-hidden transition-all min-w-0 w-full"
        style={{
          background: 'var(--color-bg-input)',
          border: '1px solid var(--color-border)',
          height: '36px',
        }}
      >
        <div className="pl-2.5 sm:pl-3.5 flex items-center flex-shrink-0" style={{ color: 'var(--color-text-tertiary)' }}>
          {searchLoading ? (
            <Loader2 size={16} className="animate-spin" />
          ) : (
            <Search size={16} />
          )}
        </div>

        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => suggestions.length > 0 && setShowSuggestions(true)}
          onKeyDown={handleKeyDown}
          placeholder="Search city..."
          className="flex-1 min-w-0 bg-transparent px-2 sm:px-3 h-full text-xs sm:text-sm focus:outline-none"
          style={{
            color: 'var(--color-text-primary)',
            fontFamily: 'var(--font-body)',
          }}
          autoComplete="off"
          aria-label="Search for a city"
          aria-expanded={showSuggestions}
          aria-autocomplete="list"
          role="combobox"
        />

        {query && (
          <button
            onClick={clearQuery}
            className="px-1.5 sm:px-2 flex items-center justify-center h-full transition-colors flex-shrink-0"
            style={{ color: 'var(--color-text-tertiary)', cursor: 'pointer', background: 'none', border: 'none' }}
            aria-label="Clear search"
          >
            <X size={15} />
          </button>
        )}

        <button
          onClick={geo.requestLocation}
          disabled={geo.loading}
          className="px-2.5 sm:px-3 flex items-center justify-center h-full border-l transition-colors flex-shrink-0"
          style={{
            color: 'var(--color-text-tertiary)',
            borderColor: 'var(--color-border)',
            cursor: geo.loading ? 'wait' : 'pointer',
            background: 'none',
          }}
          title="Use my location"
          aria-label="Use my current location"
        >
          {geo.loading ? (
            <Loader2 size={15} className="animate-spin" />
          ) : (
            <MapPin size={15} />
          )}
        </button>
      </div>

      {/* Geolocation error */}
      {geo.error && (
        <div
          className="mt-2 text-xs p-2 rounded-lg"
          style={{
            background: 'rgba(239, 68, 68, 0.08)',
            color: 'var(--color-error)',
            border: '1px solid rgba(239, 68, 68, 0.2)',
          }}
          role="alert"
        >
          {geo.error}
          <button
            onClick={geo.clearError}
            className="ml-2 underline"
            style={{ cursor: 'pointer', background: 'none', border: 'none', color: 'inherit' }}
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Suggestions dropdown */}
      {showSuggestions && suggestions.length > 0 && (
        <SearchSuggestions
          suggestions={suggestions}
          activeIndex={activeIndex}
          onSelect={selectLocation}
        />
      )}
    </div>
  );
}
