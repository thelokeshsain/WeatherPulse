// ========================================
// WeatherPulse — Unit Toggle
// ========================================

import { useSettings } from '../../context/SettingsContext';
import { UNITS } from '../../utils/constants';

export default function UnitToggle({ compact = false }) {
  const { units, toggleUnits } = useSettings();
  const isMetric = units === UNITS.METRIC;

  return (
    <button
      onClick={toggleUnits}
      className="inline-flex items-center rounded-xl font-semibold transition-all hover:scale-105 active:scale-95"
      style={{
        height: compact ? '36px' : '40px',
        padding: compact ? '0 10px' : '0 14px',
        background: 'var(--color-surface-2)',
        border: '1px solid var(--color-border)',
        color: 'var(--color-text-secondary)',
        cursor: 'pointer',
        fontSize: compact ? '0.75rem' : '0.8125rem',
        letterSpacing: '0.01em',
      }}
      aria-label={`Switch to ${isMetric ? 'Fahrenheit' : 'Celsius'}`}
      title={`Switch to ${isMetric ? '°F / mph' : '°C / km/h'}`}
    >
      <span style={{ color: isMetric ? 'var(--color-accent-primary)' : 'var(--color-text-tertiary)' }}>°C</span>
      <span style={{ color: 'var(--color-text-tertiary)', margin: '0 4px' }}>/</span>
      <span style={{ color: !isMetric ? 'var(--color-accent-primary)' : 'var(--color-text-tertiary)' }}>°F</span>
    </button>
  );
}
