// ========================================
// WeatherPulse — Settings Panel
// ========================================

import { X, Trash2, Volume2, VolumeX } from 'lucide-react';
import { useSettings } from '../../context/SettingsContext';
import { UNITS } from '../../utils/constants';

export default function SettingsPanel({ isOpen, onClose }) {
  const {
    units, setUnits,
    isDark, toggleTheme,
    soundEnabled, setSoundEnabled,
    favorites, clearFavorites,
    recentSearches, clearRecentSearches,
  } = useSettings();

  if (!isOpen) return null;

  return (
    <>
      {/* Overlay */}
      <div className="settings-overlay" onClick={onClose} aria-hidden="true" />

      {/* Drawer */}
      <div
        className="settings-drawer"
        role="dialog"
        aria-label="Settings"
        aria-modal="true"
      >
        <div className="p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <h2
              className="text-xl font-bold"
              style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-text-primary)' }}
            >
              Settings
            </h2>
            <button
              onClick={onClose}
              className="p-2 rounded-xl transition-all hover:scale-105"
              style={{
                background: 'var(--color-surface-2)',
                border: '1px solid var(--color-border)',
                color: 'var(--color-text-secondary)',
                cursor: 'pointer',
              }}
              aria-label="Close settings"
            >
              <X size={18} />
            </button>
          </div>

          {/* Settings Groups */}
          <div className="space-y-6">
            {/* Temperature Unit */}
            <SettingGroup title="Temperature Unit">
              <div className="flex gap-2">
                <SettingOption
                  label="Celsius (°C)"
                  active={units === UNITS.METRIC}
                  onClick={() => setUnits(UNITS.METRIC)}
                />
                <SettingOption
                  label="Fahrenheit (°F)"
                  active={units === UNITS.IMPERIAL}
                  onClick={() => setUnits(UNITS.IMPERIAL)}
                />
              </div>
            </SettingGroup>

            {/* Theme */}
            <SettingGroup title="Appearance">
              <div className="flex gap-2">
                <SettingOption label="Dark" active={isDark} onClick={() => { if (!isDark) toggleTheme(); }} />
                <SettingOption label="Light" active={!isDark} onClick={() => { if (isDark) toggleTheme(); }} />
              </div>
            </SettingGroup>

            {/* Sound */}
            <SettingGroup title="Ambient Sounds">
              <button
                onClick={() => setSoundEnabled(!soundEnabled)}
                className="flex items-center gap-3 w-full p-3 rounded-xl transition-all"
                style={{
                  background: soundEnabled ? 'rgba(99, 102, 241, 0.1)' : 'var(--color-surface-1)',
                  border: `1px solid ${soundEnabled ? 'var(--color-accent-primary)' : 'var(--color-border)'}`,
                  color: 'var(--color-text-primary)',
                  cursor: 'pointer',
                }}
              >
                {soundEnabled ? <Volume2 size={18} /> : <VolumeX size={18} />}
                <span className="text-sm font-medium">
                  {soundEnabled ? 'Sounds On' : 'Sounds Off'}
                </span>
              </button>
              <p
                className="text-xs mt-2"
                style={{ color: 'var(--color-text-tertiary)' }}
              >
                Play ambient sounds matching the current weather condition.
              </p>
            </SettingGroup>

            {/* Data Management */}
            <SettingGroup title="Data">
              <div className="space-y-2">
                <button
                  onClick={clearRecentSearches}
                  disabled={recentSearches.length === 0}
                  className="flex items-center gap-3 w-full p-3 rounded-xl text-sm transition-all"
                  style={{
                    background: 'var(--color-surface-1)',
                    border: '1px solid var(--color-border)',
                    color: recentSearches.length ? 'var(--color-text-primary)' : 'var(--color-text-tertiary)',
                    cursor: recentSearches.length ? 'pointer' : 'not-allowed',
                    opacity: recentSearches.length ? 1 : 0.5,
                  }}
                >
                  <Trash2 size={16} />
                  Clear Recent Searches ({recentSearches.length})
                </button>

                <button
                  onClick={clearFavorites}
                  disabled={favorites.length === 0}
                  className="flex items-center gap-3 w-full p-3 rounded-xl text-sm transition-all"
                  style={{
                    background: 'var(--color-surface-1)',
                    border: '1px solid var(--color-border)',
                    color: favorites.length ? 'var(--color-text-primary)' : 'var(--color-text-tertiary)',
                    cursor: favorites.length ? 'pointer' : 'not-allowed',
                    opacity: favorites.length ? 1 : 0.5,
                  }}
                >
                  <Trash2 size={16} />
                  Clear Favorites ({favorites.length})
                </button>
              </div>
            </SettingGroup>
          </div>
        </div>
      </div>
    </>
  );
}

function SettingGroup({ title, children }) {
  return (
    <div>
      <h3
        className="text-xs font-semibold uppercase tracking-wider mb-3"
        style={{ color: 'var(--color-text-tertiary)' }}
      >
        {title}
      </h3>
      {children}
    </div>
  );
}

function SettingOption({ label, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className="flex-1 py-2.5 px-4 rounded-xl text-sm font-medium transition-all"
      style={{
        background: active ? 'rgba(99, 102, 241, 0.12)' : 'var(--color-surface-1)',
        border: `1px solid ${active ? 'var(--color-accent-primary)' : 'var(--color-border)'}`,
        color: active ? 'var(--color-accent-primary)' : 'var(--color-text-secondary)',
        cursor: 'pointer',
      }}
    >
      {label}
    </button>
  );
}
