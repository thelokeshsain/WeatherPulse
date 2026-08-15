// ========================================
// WeatherPulse — Air Quality Card
// ========================================

import { Wind } from 'lucide-react';
import { getAqiLevel } from '../../utils/weatherUtils';

export default function AirQuality({ data }) {
  if (!data || !data.aqi) return null;

  const level = getAqiLevel(data.aqi);

  const pollutants = [
    { label: 'PM2.5', value: data.pm2_5, unit: 'μg/m³' },
    { label: 'PM10', value: data.pm10, unit: 'μg/m³' },
    { label: 'O₃', value: data.o3, unit: 'μg/m³' },
    { label: 'NO₂', value: data.no2, unit: 'μg/m³' },
    { label: 'SO₂', value: data.so2, unit: 'μg/m³' },
    { label: 'CO', value: data.co, unit: 'μg/m³' },
  ].filter(p => p.value != null);

  return (
    <div className="glass-card-static p-4 sm:p-5 animate-slide-up" style={{ animationDelay: '240ms' }}>
      <h3
        className="text-sm font-semibold uppercase tracking-wider flex items-center gap-2 mb-4"
        style={{ color: 'var(--color-text-tertiary)', fontFamily: 'var(--font-heading)' }}
      >
        <Wind size={14} />
        Air Quality
      </h3>

      {/* AQI Display */}
      <div className="flex items-center gap-4 mb-5">
        <div
          className="w-16 h-16 rounded-2xl flex items-center justify-center text-2xl font-bold flex-shrink-0"
          style={{
            background: `${level.color}15`,
            color: level.color,
            border: `2px solid ${level.color}30`,
          }}
        >
          {data.aqi}
        </div>
        <div>
          <p
            className="text-lg font-bold"
            style={{ color: level.color }}
          >
            {level.label}
          </p>
          <p
            className="text-xs"
            style={{ color: 'var(--color-text-tertiary)' }}
          >
            {level.description}
          </p>
        </div>
      </div>

      {/* AQI Scale Bar */}
      <div className="mb-5">
        <div className="flex rounded-full overflow-hidden h-2 gap-px">
          {[
            { color: '#22c55e', label: 'Good' },
            { color: '#84cc16', label: 'Fair' },
            { color: '#eab308', label: 'Moderate' },
            { color: '#f97316', label: 'Poor' },
            { color: '#ef4444', label: 'Very Poor' },
          ].map((seg, i) => (
            <div
              key={seg.label}
              className="flex-1 transition-opacity"
              style={{
                background: seg.color,
                opacity: data.aqi >= i + 1 ? 1 : 0.2,
              }}
            />
          ))}
        </div>
      </div>

      {/* Pollutants */}
      {pollutants.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-3">
          {pollutants.map((p) => (
            <div
              key={p.label}
              className="text-center p-2 rounded-lg"
              style={{ background: 'var(--color-surface-1)' }}
            >
              <p
                className="text-xs font-medium mb-0.5"
                style={{ color: 'var(--color-text-tertiary)' }}
              >
                {p.label}
              </p>
              <p
                className="text-sm font-bold"
                style={{ color: 'var(--color-text-primary)' }}
              >
                {p.value.toFixed(1)}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
