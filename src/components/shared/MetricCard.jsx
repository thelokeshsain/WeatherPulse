// ========================================
// WeatherPulse — Reusable Metric Card
// ========================================

export default function MetricCard({ icon: Icon, label, value, unit, description, color }) {
  return (
    <div className="metric-card" role="group" aria-label={label}>
      <div className="flex items-start gap-3">
        <div
          className="flex-shrink-0 w-9 h-9 rounded-lg flex items-center justify-center"
          style={{ background: color ? `${color}15` : 'var(--color-surface-2)' }}
        >
          <Icon size={18} style={{ color: color || 'var(--color-accent-primary)' }} />
        </div>
        <div className="min-w-0 flex-1">
          <p
            className="text-xs font-medium mb-0.5 truncate"
            style={{ color: 'var(--color-text-tertiary)' }}
          >
            {label}
          </p>
          <p
            className="text-lg font-bold leading-tight"
            style={{ color: 'var(--color-text-primary)' }}
          >
            {value}
            {unit && (
              <span
                className="text-sm font-medium ml-0.5"
                style={{ color: 'var(--color-text-tertiary)' }}
              >
                {unit}
              </span>
            )}
          </p>
          {description && (
            <p
              className="text-xs mt-0.5 truncate"
              style={{ color: 'var(--color-text-tertiary)' }}
            >
              {description}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
