import { useMemo } from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts';
import { TrendingUp } from 'lucide-react';
import { useWeatherContext } from '../../context/WeatherContext';
import { useSettings } from '../../context/SettingsContext';
import { UNIT_LABELS } from '../../utils/constants';
import { formatTimeShort, formatDateString } from '../../utils/dateUtils';
import { extractHourlyForDate } from '../../utils/weatherUtils';

export default function TemperatureChart() {
  const { forecastRaw, current, selectedDate } = useWeatherContext();
  const { units } = useSettings();

  const unitLabel = UNIT_LABELS[units];
  const timezone = current?.timezone || 0;

  const chartData = useMemo(() => {
    const hourlyItems = extractHourlyForDate(forecastRaw?.list, selectedDate, timezone);
    if (!hourlyItems?.length) return [];
    return hourlyItems.map((item) => ({
      time: formatTimeShort(item.dt, timezone),
      temp: Math.round(item.temp * 10) / 10,
      feelsLike: Math.round(item.feelsLike * 10) / 10,
    }));
  }, [forecastRaw, selectedDate, timezone]);

  if (!chartData.length) return null;

  return (
    <div className="glass-card-static p-4 sm:p-5 animate-slide-up" style={{ animationDelay: '180ms' }}>
      <div className="flex items-center justify-between mb-4">
        <h3
          className="text-sm font-semibold uppercase tracking-wider flex items-center gap-2"
          style={{ color: 'var(--color-text-tertiary)', fontFamily: 'var(--font-heading)' }}
        >
          <TrendingUp size={14} />
          Temperature Trend
        </h3>
        {selectedDate && (
          <span
            className="text-xs font-semibold px-2 py-0.5 rounded-full"
            style={{
              background: 'rgba(99, 102, 241, 0.15)',
              color: 'var(--color-accent-primary)',
            }}
          >
            {formatDateString(selectedDate)}
          </span>
        )}
      </div>

      <div className="w-full" style={{ height: '200px' }}>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData} margin={{ top: 10, right: 10, bottom: 0, left: 0 }}>
            <defs>
              <linearGradient id="tempGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--color-accent-primary)" stopOpacity={0.35} />
                <stop offset="95%" stopColor="var(--color-accent-primary)" stopOpacity={0} />
              </linearGradient>
            </defs>

            <CartesianGrid strokeDasharray="3 3" vertical={false} />

            <XAxis
              dataKey="time"
              tick={{ fontSize: 11 }}
              tickLine={false}
              axisLine={false}
            />

            <YAxis
              tick={{ fontSize: 11 }}
              tickLine={false}
              axisLine={false}
              tickFormatter={(v) => `${Math.round(v)}°`}
              domain={[(dataMin) => Math.floor(dataMin - 1), (dataMax) => Math.ceil(dataMax + 1)]}
              allowDecimals={false}
              width={35}
            />

            <Tooltip
              content={<CustomTooltip unitLabel={unitLabel} />}
            />

            <Area
              type="monotone"
              dataKey="temp"
              stroke="var(--color-accent-primary)"
              strokeWidth={2.5}
              fill="url(#tempGradient)"
              dot={false}
              activeDot={{ r: 4, fill: 'var(--color-accent-primary)', stroke: 'var(--color-bg-primary)', strokeWidth: 2 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

function CustomTooltip({ active, payload, label, unitLabel }) {
  if (!active || !payload?.length) return null;

  return (
    <div
      className="rounded-xl px-3 py-2 text-xs"
      style={{
        background: 'var(--color-bg-elevated)',
        border: '1px solid var(--color-border)',
        boxShadow: 'var(--shadow-lg)',
      }}
    >
      <p className="font-medium mb-1" style={{ color: 'var(--color-text-tertiary)' }}>
        {label}
      </p>
      <p className="font-bold" style={{ color: 'var(--color-text-primary)' }}>
        {payload[0].value}{unitLabel.temp}
      </p>
    </div>
  );
}
