// ========================================
// WeatherPulse — Weather Alerts
// ========================================

import { useState } from 'react';
import { AlertTriangle, ChevronDown, ChevronUp } from 'lucide-react';

/**
 * Weather alert component.
 * Only renders if alert data is actually provided.
 * OpenWeather free tier does NOT provide alerts — this is ready
 * for when/if the user upgrades to One Call API 3.0.
 */
export default function WeatherAlerts({ alerts }) {
  if (!alerts?.length) return null;

  return (
    <div className="space-y-3 animate-slide-up">
      {alerts.map((alert, index) => (
        <AlertItem key={index} alert={alert} />
      ))}
    </div>
  );
}

function AlertItem({ alert }) {
  const [expanded, setExpanded] = useState(false);

  const severityClass = getSeverityClass(alert.event);

  return (
    <div
      className={`rounded-xl p-4 ${severityClass}`}
      role="alert"
    >
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center justify-between gap-3 text-left"
        style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'inherit' }}
        aria-expanded={expanded}
      >
        <div className="flex items-center gap-3 min-w-0">
          <AlertTriangle size={18} className="flex-shrink-0" />
          <div className="min-w-0">
            <p className="font-semibold text-sm truncate" style={{ color: 'var(--color-text-primary)' }}>
              {alert.event || 'Weather Alert'}
            </p>
            {alert.sender_name && (
              <p className="text-xs" style={{ color: 'var(--color-text-tertiary)' }}>
                {alert.sender_name}
              </p>
            )}
          </div>
        </div>
        {expanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
      </button>

      {expanded && alert.description && (
        <div className="mt-3 pt-3" style={{ borderTop: '1px solid var(--color-border)' }}>
          <p className="text-sm leading-relaxed" style={{ color: 'var(--color-text-secondary)' }}>
            {alert.description}
          </p>
        </div>
      )}
    </div>
  );
}

function getSeverityClass(event) {
  if (!event) return 'alert-minor';
  const lower = event.toLowerCase();
  if (lower.includes('extreme') || lower.includes('tornado') || lower.includes('hurricane'))
    return 'alert-extreme';
  if (lower.includes('severe') || lower.includes('warning'))
    return 'alert-severe';
  if (lower.includes('watch') || lower.includes('advisory'))
    return 'alert-moderate';
  return 'alert-minor';
}
