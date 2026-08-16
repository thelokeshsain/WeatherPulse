// ========================================
// WeatherPulse — Header
// ========================================

import { useState, useRef } from 'react';
import { Settings, CloudSun } from 'lucide-react';
import SearchBar from '../search/SearchBar';
import ThemeToggle from '../ui/ThemeToggle';
import UnitToggle from '../ui/UnitToggle';
import SettingsPanel from '../ui/SettingsPanel';
import { useWeatherContext } from '../../context/WeatherContext';
import { useSettings } from '../../context/SettingsContext';

export default function Header() {
  const [settingsOpen, setSettingsOpen] = useState(false);
  const searchInputRef = useRef(null);
  const { clearWeather } = useWeatherContext();
  const { setLastLocation } = useSettings();

  const handleGoHome = () => {
    clearWeather();
    setLastLocation(null);
  };

  return (
    <>
      <header
        className="sticky top-0 z-30"
        style={{
          background: 'var(--color-bg-glass)',
          backdropFilter: 'blur(20px) saturate(180%)',
          WebkitBackdropFilter: 'blur(20px) saturate(180%)',
          borderBottom: '1px solid var(--color-border)',
        }}
      >
        <div
          className="mx-auto flex items-center gap-2 sm:gap-3 px-3 sm:px-6"
          style={{ maxWidth: 'var(--max-width)', height: 'var(--header-height)' }}
        >
          {/* Logo / Brand — Clickable to go home */}
          <button
            onClick={handleGoHome}
            className="flex items-center gap-2 flex-shrink-0 transition-transform hover:scale-105 active:scale-95 text-left focus:outline-none cursor-pointer p-1 -m-1 rounded-xl"
            title="Go to Home / Search"
            aria-label="Go to WeatherPulse Home"
            style={{ background: 'none', border: 'none' }}
          >
            <CloudSun size={24} style={{ color: 'var(--color-accent-primary)' }} />
            <span
              className="text-base font-bold hidden sm:block select-none"
              style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-text-primary)' }}
            >
              Weather<span style={{ color: 'var(--color-accent-primary)' }}>Pulse</span>
            </span>
          </button>

          {/* Search — takes remaining space with min-w-0 so it doesn't push controls offscreen */}
          <div className="flex-1 min-w-0 flex justify-center px-1">
            <SearchBar inputRef={searchInputRef} />
          </div>

          {/* Controls — always visible with flex-shrink-0 */}
          <div className="flex items-center gap-1.5 sm:gap-2 flex-shrink-0">
            <span className="hidden sm:inline-flex">
              <UnitToggle compact />
            </span>
            <ThemeToggle compact />
            <button
              onClick={() => setSettingsOpen(true)}
              className="inline-flex items-center justify-center rounded-xl transition-all hover:scale-105 active:scale-95 flex-shrink-0"
              style={{
                width: '34px',
                height: '34px',
                background: 'var(--color-surface-2)',
                border: '1px solid var(--color-border)',
                color: 'var(--color-text-secondary)',
                cursor: 'pointer',
              }}
              aria-label="Open settings"
              title="Settings"
            >
              <Settings size={16} />
            </button>
          </div>
        </div>
      </header>

      <SettingsPanel isOpen={settingsOpen} onClose={() => setSettingsOpen(false)} />
    </>
  );
}
