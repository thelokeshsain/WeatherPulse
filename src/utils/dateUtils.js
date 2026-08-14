// ========================================
// WeatherPulse — Date/Time Utilities
// ========================================

/**
 * Format a unix timestamp to a localized time string
 */
export function formatTime(timestamp, timezone = 0) {
  if (!timestamp) return '--:--';
  const date = new Date((timestamp + timezone) * 1000);
  return date.toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
    timeZone: 'UTC',
  });
}

/**
 * Format a unix timestamp to a short time (e.g., "3 PM")
 */
export function formatTimeShort(timestamp, timezone = 0) {
  if (!timestamp) return '--';
  const date = new Date((timestamp + timezone) * 1000);
  return date.toLocaleTimeString([], {
    hour: 'numeric',
    hour12: true,
    timeZone: 'UTC',
  });
}

/**
 * Format a unix timestamp to day name (e.g., "Monday")
 */
export function formatDayName(timestamp, timezone = 0) {
  if (!timestamp) return '--';
  const date = new Date((timestamp + timezone) * 1000);
  return date.toLocaleDateString([], {
    weekday: 'long',
    timeZone: 'UTC',
  });
}

/**
 * Format a unix timestamp to short day name (e.g., "Mon")
 */
export function formatDayShort(timestamp, timezone = 0) {
  if (!timestamp) return '--';
  const date = new Date((timestamp + timezone) * 1000);
  return date.toLocaleDateString([], {
    weekday: 'short',
    timeZone: 'UTC',
  });
}

/**
 * Format a date string (YYYY-MM-DD) to display format
 */
export function formatDateString(dateStr) {
  if (!dateStr) return '--';
  const date = new Date(dateStr + 'T12:00:00');
  const today = new Date();
  const tomorrow = new Date();
  tomorrow.setDate(today.getDate() + 1);

  if (dateStr === today.toISOString().split('T')[0]) return 'Today';
  if (dateStr === tomorrow.toISOString().split('T')[0]) return 'Tomorrow';

  return date.toLocaleDateString([], {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });
}

/**
 * Format "last updated" relative time
 */
export function formatLastUpdated(timestamp) {
  if (!timestamp) return '';
  const now = Date.now();
  const diff = Math.floor((now - timestamp) / 1000);

  if (diff < 60) return 'Just now';
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  return new Date(timestamp).toLocaleDateString();
}

/**
 * Check if a timestamp represents "now" (current hour)
 */
export function isCurrentHour(timestamp, timezone = 0) {
  const itemDate = new Date((timestamp + timezone) * 1000);
  const now = new Date();
  // Adjust now to the location's timezone
  const utcNow = now.getTime() / 1000 + timezone;
  const nowDate = new Date(utcNow * 1000);
  return (
    itemDate.getUTCHours() === nowDate.getUTCHours() &&
    itemDate.getUTCDate() === nowDate.getUTCDate()
  );
}
