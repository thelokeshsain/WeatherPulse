// ========================================
// WeatherPulse — Theme Toggle
// ========================================

import { Sun, Moon } from 'lucide-react';
import { useSettings } from '../../context/SettingsContext';

export default function ThemeToggle({ compact = false }) {
  const { isDark, toggleTheme } = useSettings();

  return (
    <button
      onClick={toggleTheme}
      className="relative inline-flex items-center justify-center rounded-xl transition-all hover:scale-105 active:scale-95 flex-shrink-0"
      style={{
        width: compact ? '34px' : '40px',
        height: compact ? '34px' : '40px',
        background: 'var(--color-surface-2)',
        border: '1px solid var(--color-border)',
        color: 'var(--color-text-secondary)',
        cursor: 'pointer',
      }}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={isDark ? 'Light mode' : 'Dark mode'}
    >
      {isDark ? (
        <Sun size={compact ? 16 : 18} />
      ) : (
        <Moon size={compact ? 16 : 18} />
      )}
    </button>
  );
}
