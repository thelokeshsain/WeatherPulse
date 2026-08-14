// ========================================
// WeatherPulse — useTheme Hook
// ========================================

import { useState, useEffect, useCallback } from 'react';
import { STORAGE_KEYS, THEMES } from '../utils/constants';

/**
 * Theme management hook.
 * Detects system preference, allows manual override, persists to localStorage.
 */
export function useTheme() {
  const [theme, setThemeState] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.THEME);
      if (stored === THEMES.LIGHT || stored === THEMES.DARK) return stored;
    } catch {}
    // Default to system preference
    if (window.matchMedia('(prefers-color-scheme: light)').matches) return THEMES.LIGHT;
    return THEMES.DARK;
  });

  // Apply theme to document
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    // Update theme-color meta tag
    const metaThemeColor = document.querySelector('meta[name="theme-color"]');
    if (metaThemeColor) {
      metaThemeColor.content = theme === THEMES.DARK ? '#0b1120' : '#f8fafc';
    }
  }, [theme]);

  // Listen for system preference changes
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handler = (e) => {
      const stored = localStorage.getItem(STORAGE_KEYS.THEME);
      // Only auto-switch if user hasn't manually set a preference
      if (!stored) {
        setThemeState(e.matches ? THEMES.DARK : THEMES.LIGHT);
      }
    };
    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  const setTheme = useCallback((newTheme) => {
    setThemeState(newTheme);
    try {
      localStorage.setItem(STORAGE_KEYS.THEME, newTheme);
    } catch {}
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme(theme === THEMES.DARK ? THEMES.LIGHT : THEMES.DARK);
  }, [theme, setTheme]);

  const isDark = theme === THEMES.DARK;

  return { theme, setTheme, toggleTheme, isDark };
}
