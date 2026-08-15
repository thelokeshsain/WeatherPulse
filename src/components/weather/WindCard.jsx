// ========================================
// WeatherPulse — Wind Card
// ========================================

import { Wind, Navigation } from 'lucide-react';
import { useSettings } from '../../context/SettingsContext';
import { UNIT_LABELS } from '../../utils/constants';
import { convertWindSpeed, getWindDirection } from '../../utils/weatherUtils';

export default function WindCard({ data }) {
  const { units } = useSettings();

  if (!data || data.windSpeed == null) return null;

  const unitLabel = UNIT_LABELS[units];
  const speed = convertWindSpeed(data.windSpeed, units);
  const direction = getWindDirection(data.windDeg);
  const gustSpeed = data.windGust ? convertWindSpeed(data.windGust, units) : null;

  return (
    <div className="glass-card-static p-4 sm:p-5 animate-slide-up" style={{ animationDelay: '200ms' }}>
      <h3
        className="text-sm font-semibold uppercase tracking-wider flex items-center gap-2 mb-4"
        style={{ color: 'var(--color-text-tertiary)', fontFamily: 'var(--font-heading)' }}
      >
        <Wind size={14} />
        Wind
      </h3>

      <div className="flex items-center gap-6">
        {/* Compass */}
        <div className="relative w-24 h-24 flex-shrink-0">
          {/* Compass circle */}
          <div
            className="absolute inset-0 rounded-full"
            style={{
              border: '2px solid var(--color-border)',
              background: 'var(--color-surface-1)',
            }}
          />

          {/* Cardinal labels */}
          {['N', 'E', 'S', 'W'].map((dir, i) => {
            const positions = [
              { top: '2px', left: '50%', transform: 'translateX(-50%)' },
              { top: '50%', right: '4px', transform: 'translateY(-50%)' },
              { bottom: '2px', left: '50%', transform: 'translateX(-50%)' },
              { top: '50%', left: '4px', transform: 'translateY(-50%)' },
            ];
            return (
              <span
                key={dir}
                className="absolute text-xs font-medium"
                style={{ ...positions[i], color: 'var(--color-text-tertiary)', fontSize: '0.625rem' }}
              >
                {dir}
              </span>
            );
          })}

          {/* Direction arrow */}
          <div
            className="absolute inset-0 flex items-center justify-center transition-transform"
            style={{ transform: `rotate(${data.windDeg || 0}deg)` }}
          >
            <Navigation
              size={20}
              style={{ color: 'var(--color-accent-primary)' }}
              fill="var(--color-accent-primary)"
            />
          </div>
        </div>

        {/* Stats */}
        <div className="flex-1">
          <div className="mb-3">
            <p className="text-xs" style={{ color: 'var(--color-text-tertiary)' }}>Speed</p>
            <p className="text-2xl font-bold" style={{ color: 'var(--color-text-primary)' }}>
              {speed}
              <span className="text-sm font-medium ml-1" style={{ color: 'var(--color-text-tertiary)' }}>
                {unitLabel.wind}
              </span>
            </p>
          </div>

          <div className="flex gap-4">
            <div>
              <p className="text-xs" style={{ color: 'var(--color-text-tertiary)' }}>Direction</p>
              <p className="text-sm font-semibold" style={{ color: 'var(--color-text-primary)' }}>
                {direction}
              </p>
            </div>
            {gustSpeed && (
              <div>
                <p className="text-xs" style={{ color: 'var(--color-text-tertiary)' }}>Gusts</p>
                <p className="text-sm font-semibold" style={{ color: 'var(--color-text-primary)' }}>
                  {gustSpeed} {unitLabel.wind}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
