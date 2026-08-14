// ========================================
// WeatherPulse — Offline Indicator
// ========================================

import { WifiOff } from 'lucide-react';
import { useOnlineStatus } from '../../hooks/useOnlineStatus';

export default function OfflineIndicator() {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div className="offline-banner" role="alert" aria-live="assertive">
      <div className="flex items-center justify-center gap-2">
        <WifiOff size={16} />
        <span>You're offline. Weather data may be outdated.</span>
      </div>
    </div>
  );
}
