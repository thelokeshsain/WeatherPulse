// ========================================
// WeatherPulse — Sunrise & Sunset Component
// ========================================

import { Sunrise, Sunset } from 'lucide-react';
import { formatTime } from '../../utils/dateUtils';
import { calculateDayLength, calculateSunPosition } from '../../utils/weatherUtils';

export default function SunriseSunset({ sunrise, sunset, dt, timezone }) {
  if (!sunrise || !sunset) return null;

  const dayLength = calculateDayLength(sunrise, sunset);
  const sunPos = calculateSunPosition(dt, sunrise, sunset);

  return (
    <div className="glass-card-static p-4 sm:p-5 animate-slide-up" style={{ animationDelay: '240ms' }}>
      <h3
        className="text-sm font-semibold uppercase tracking-wider mb-4"
        style={{ color: 'var(--color-text-tertiary)', fontFamily: 'var(--font-heading)' }}
      >
        Daylight
      </h3>

      {/* Sun Arc */}
      <div className="relative mx-auto" style={{ maxWidth: '280px' }}>
        <svg viewBox="0 0 200 110" className="w-full" aria-hidden="true">
          {/* Horizon line */}
          <line x1="10" y1="100" x2="190" y2="100" stroke="var(--color-border)" strokeWidth="1" />

          {/* Arc path (dashed) */}
          <path
            d="M 20 100 Q 100 -10 180 100"
            className="sun-arc-path"
          />

          {/* Progress arc */}
          {sunPos !== null && sunPos >= 0 && sunPos <= 1 && (
            <>
              <path
                d="M 20 100 Q 100 -10 180 100"
                className="sun-arc-progress"
                strokeDasharray={`${sunPos * 230} 1000`}
              />
              {/* Sun dot */}
              <SunDot position={sunPos} />
            </>
          )}

          {/* Sunrise icon position */}
          <g transform="translate(12, 82)">
            <Sunrise size={14} style={{ color: 'var(--weather-clear)' }} />
          </g>

          {/* Sunset icon position */}
          <g transform="translate(174, 82)">
            <Sunset size={14} style={{ color: 'var(--color-text-tertiary)' }} />
          </g>
        </svg>
      </div>

      {/* Times */}
      <div className="flex items-center justify-between mt-2 px-2">
        <div className="text-center">
          <p className="text-xs" style={{ color: 'var(--color-text-tertiary)' }}>Sunrise</p>
          <p className="text-sm font-semibold" style={{ color: 'var(--color-text-primary)' }}>
            {formatTime(sunrise, timezone)}
          </p>
        </div>

        {dayLength && (
          <div className="text-center">
            <p className="text-xs" style={{ color: 'var(--color-text-tertiary)' }}>Day Length</p>
            <p className="text-sm font-semibold" style={{ color: 'var(--color-text-primary)' }}>
              {dayLength.hours}h {dayLength.minutes}m
            </p>
          </div>
        )}

        <div className="text-center">
          <p className="text-xs" style={{ color: 'var(--color-text-tertiary)' }}>Sunset</p>
          <p className="text-sm font-semibold" style={{ color: 'var(--color-text-primary)' }}>
            {formatTime(sunset, timezone)}
          </p>
        </div>
      </div>
    </div>
  );
}

/**
 * Calculate sun position on the quadratic bezier curve
 * P0 = (20, 100), P1 = (100, -10), P2 = (180, 100)
 */
function SunDot({ position }) {
  const t = position;
  const p0 = { x: 20, y: 100 };
  const p1 = { x: 100, y: -10 };
  const p2 = { x: 180, y: 100 };

  const x = (1 - t) * (1 - t) * p0.x + 2 * (1 - t) * t * p1.x + t * t * p2.x;
  const y = (1 - t) * (1 - t) * p0.y + 2 * (1 - t) * t * p1.y + t * t * p2.y;

  return (
    <circle cx={x} cy={y} r={5} className="sun-dot" />
  );
}
