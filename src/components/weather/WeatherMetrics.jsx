// ========================================
// WeatherPulse — Weather Metrics Grid
// ========================================

import {
  Droplets, Wind, Eye, Gauge, CloudRain,
  Cloud, Compass, Waves,
} from 'lucide-react';
import MetricCard from '../shared/MetricCard';
import { useSettings } from '../../context/SettingsContext';
import { useWeatherContext } from '../../context/WeatherContext';
import { UNIT_LABELS } from '../../utils/constants';
import { convertWindSpeed, convertVisibility, getWindDirection } from '../../utils/weatherUtils';

export default function WeatherMetrics() {
  const { current } = useWeatherContext();
  const { units } = useSettings();

  if (!current) return null;

  const unitLabel = UNIT_LABELS[units];

  const metrics = [
    {
      icon: Droplets,
      label: 'Humidity',
      value: current.humidity,
      unit: '%',
      description: getHumidityDesc(current.humidity),
      color: '#3b82f6',
      show: current.humidity != null,
    },
    {
      icon: Wind,
      label: 'Wind Speed',
      value: convertWindSpeed(current.windSpeed, units),
      unit: unitLabel.wind,
      description: current.windGust ? `Gusts ${convertWindSpeed(current.windGust, units)} ${unitLabel.wind}` : null,
      color: '#64748b',
      show: current.windSpeed != null,
    },
    {
      icon: Compass,
      label: 'Wind Direction',
      value: getWindDirection(current.windDeg),
      unit: current.windDeg != null ? `${current.windDeg}°` : '',
      color: '#8b5cf6',
      show: current.windDeg != null,
    },
    {
      icon: Eye,
      label: 'Visibility',
      value: convertVisibility(current.visibility, units),
      unit: unitLabel.visibility,
      description: getVisibilityDesc(current.visibility),
      color: '#10b981',
      show: current.visibility != null,
    },
    {
      icon: Gauge,
      label: 'Pressure',
      value: current.pressure,
      unit: unitLabel.pressure,
      description: getPressureDesc(current.pressure),
      color: '#f97316',
      show: current.pressure != null,
    },
    {
      icon: Cloud,
      label: 'Cloud Cover',
      value: current.clouds,
      unit: '%',
      color: '#94a3b8',
      show: current.clouds != null,
    },
    {
      icon: CloudRain,
      label: 'Precipitation',
      value: current.rain1h || current.snow1h || 0,
      unit: unitLabel.precipitation,
      description: current.snow1h ? 'Snow (1h)' : 'Rain (1h)',
      color: '#06b6d4',
      show: (current.rain1h != null && current.rain1h > 0) || (current.snow1h != null && current.snow1h > 0),
    },
    {
      icon: Waves,
      label: 'Dew Point',
      value: calculateDewPoint(current.temp, current.humidity),
      unit: unitLabel.temp,
      color: '#14b8a6',
      show: current.temp != null && current.humidity != null,
    },
  ].filter(m => m.show);

  return (
    <div className="animate-slide-up" style={{ animationDelay: '180ms' }}>
      <div className="metrics-grid stagger-children">
        {metrics.map((metric) => (
          <MetricCard
            key={metric.label}
            icon={metric.icon}
            label={metric.label}
            value={metric.value}
            unit={metric.unit}
            description={metric.description}
            color={metric.color}
          />
        ))}
      </div>
    </div>
  );
}

// Helper descriptions
function getHumidityDesc(h) {
  if (h < 30) return 'Dry';
  if (h < 60) return 'Comfortable';
  if (h < 80) return 'Humid';
  return 'Very humid';
}

function getVisibilityDesc(v) {
  if (!v) return null;
  const km = v / 1000;
  if (km >= 10) return 'Clear';
  if (km >= 5) return 'Moderate';
  if (km >= 1) return 'Poor';
  return 'Very poor';
}

function getPressureDesc(p) {
  if (!p) return null;
  if (p > 1025) return 'High pressure';
  if (p < 1005) return 'Low pressure';
  return 'Normal';
}

function calculateDewPoint(temp, humidity) {
  if (temp == null || humidity == null) return '--';
  // Magnus formula approximation
  const a = 17.27;
  const b = 237.7;
  const alpha = (a * temp) / (b + temp) + Math.log(humidity / 100);
  const dewPoint = (b * alpha) / (a - alpha);
  return Math.round(dewPoint);
}
