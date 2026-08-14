// ========================================
// WeatherPulse — Error Page Fallback View
// ========================================

import { useState } from 'react';
import {
  CloudLightning,
  RefreshCw,
  Home,
  Copy,
  Check,
  RotateCcw,
  ChevronDown,
  ChevronUp,
  ShieldAlert,
  Wifi,
} from 'lucide-react';

export default function ErrorPage({
  error,
  errorInfo,
  onRetry,
  onReset,
}) {
  const [copied, setCopied] = useState(false);
  const [detailsOpen, setDetailsOpen] = useState(false);

  const handleCopy = async () => {
    const diagnosticData = {
      app: 'WeatherPulse',
      timestamp: new Date().toISOString(),
      url: window.location.href,
      userAgent: navigator.userAgent,
      error: error?.toString() || 'Unknown runtime error',
      stack: error?.stack || null,
      componentStack: errorInfo?.componentStack || null,
    };

    try {
      await navigator.clipboard.writeText(JSON.stringify(diagnosticData, null, 2));
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback
    }
  };

  const handleFullReset = () => {
    try {
      localStorage.removeItem('weatherpulse-cache');
      localStorage.removeItem('weatherpulse-last-location');
    } catch {}
    if (onReset) {
      onReset();
    } else {
      window.location.href = window.location.origin + window.location.pathname;
    }
  };

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center p-4 sm:p-6 relative overflow-hidden"
      style={{
        background: 'var(--color-bg-primary)',
        color: 'var(--color-text-primary)',
      }}
    >
      {/* Subtle background glow effect */}
      <div
        className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full blur-3xl opacity-20 pointer-events-none"
        style={{ background: 'var(--color-accent-primary)' }}
        aria-hidden="true"
      />
      <div
        className="absolute top-1/2 left-1/3 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full blur-3xl opacity-10 pointer-events-none"
        style={{ background: 'var(--color-error)' }}
        aria-hidden="true"
      />

      {/* Central Error Card */}
      <div className="w-full max-w-lg relative z-10 animate-slide-up">
        <div className="glass-card-static p-6 sm:p-8 text-center shadow-2xl">
          {/* Status Badge */}
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold mb-6"
            style={{
              background: 'rgba(239, 68, 68, 0.12)',
              color: 'var(--color-error)',
              border: '1px solid rgba(239, 68, 68, 0.25)',
            }}
          >
            <ShieldAlert size={14} />
            <span>Application Error · Safe Mode Active</span>
          </div>

          {/* Animated Weather Glitch Icon */}
          <div className="relative mx-auto mb-6 w-20 h-20 sm:w-24 sm:h-24 flex items-center justify-center">
            <div
              className="absolute inset-0 rounded-3xl blur-xl opacity-40 animate-pulse"
              style={{ background: 'rgba(99, 102, 241, 0.3)' }}
            />
            <div
              className="relative w-full h-full rounded-2xl flex items-center justify-center"
              style={{
                background: 'var(--color-surface-2)',
                border: '1px solid var(--color-border)',
              }}
            >
              <CloudLightning
                size={42}
                className="animate-bounce"
                style={{
                  color: 'var(--color-accent-primary)',
                  animationDuration: '2.5s',
                }}
              />
            </div>
          </div>

          {/* Title & Description */}
          <h1
            className="text-2xl sm:text-3xl font-extrabold mb-3 tracking-tight"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            Atmospheric Hiccup
          </h1>
          <p
            className="text-sm sm:text-base mb-8 leading-relaxed max-w-md mx-auto"
            style={{ color: 'var(--color-text-secondary)' }}
          >
            WeatherPulse encountered an unexpected rendering disturbance. Your saved
            favorites, preferences, and theme choices are completely safe.
          </p>

          {/* Primary Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center mb-6">
            {onRetry && (
              <button
                onClick={onRetry}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm transition-all hover:scale-[1.02] active:scale-[0.98] cursor-pointer shadow-lg"
                style={{
                  background: 'var(--gradient-accent)',
                  color: 'white',
                  border: 'none',
                }}
                aria-label="Try loading weather dashboard again"
              >
                <RefreshCw size={16} />
                <span>Try Again</span>
              </button>
            )}

            <button
              onClick={handleFullReset}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm transition-all hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
              style={{
                background: 'var(--color-surface-2)',
                color: 'var(--color-text-primary)',
                border: '1px solid var(--color-border)',
              }}
              aria-label="Return to WeatherPulse Home"
            >
              <Home size={16} />
              <span>Go to Home</span>
            </button>
          </div>

          {/* Secondary Reset / Clean Cache Option */}
          <div className="flex items-center justify-center gap-4 text-xs mb-6">
            <button
              onClick={handleFullReset}
              className="inline-flex items-center gap-1.5 transition-colors cursor-pointer hover:underline"
              style={{ color: 'var(--color-text-tertiary)' }}
              title="Clears corrupted location cache and restarts safely"
            >
              <RotateCcw size={12} />
              <span>Clear Session Cache</span>
            </button>
            <span style={{ color: 'var(--color-border)' }}>•</span>
            <button
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 transition-colors cursor-pointer hover:underline"
              style={{ color: 'var(--color-text-tertiary)' }}
            >
              {copied ? <Check size={12} style={{ color: 'var(--color-success)' }} /> : <Copy size={12} />}
              <span>{copied ? 'Copied Diagnostics!' : 'Copy Error Details'}</span>
            </button>
          </div>

          {/* Collapsible Technical Error Inspection (Dev & Debug) */}
          {(error || errorInfo) && (
            <div
              className="text-left rounded-xl overflow-hidden transition-all text-xs"
              style={{
                background: 'var(--color-surface-1)',
                border: '1px solid var(--color-border)',
              }}
            >
              <button
                onClick={() => setDetailsOpen(!detailsOpen)}
                className="w-full flex items-center justify-between p-3 cursor-pointer select-none"
                style={{
                  background: 'none',
                  border: 'none',
                  color: 'var(--color-text-secondary)',
                }}
                aria-expanded={detailsOpen}
              >
                <span className="font-semibold flex items-center gap-1.5">
                  <Wifi size={13} style={{ color: 'var(--color-accent-primary)' }} />
                  Technical Diagnostic Trace
                </span>
                {detailsOpen ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
              </button>

              {detailsOpen && (
                <div
                  className="p-3 border-t overflow-x-auto space-y-2 font-mono"
                  style={{
                    borderColor: 'var(--color-border)',
                    color: 'var(--color-text-secondary)',
                    maxHeight: '220px',
                  }}
                >
                  {error && (
                    <div>
                      <p className="font-bold mb-1" style={{ color: 'var(--color-error)' }}>
                        {error.name || 'Error'}: {error.message || error.toString()}
                      </p>
                      {error.stack && (
                        <pre className="text-[11px] whitespace-pre-wrap leading-relaxed opacity-80">
                          {error.stack}
                        </pre>
                      )}
                    </div>
                  )}

                  {errorInfo?.componentStack && (
                    <div className="pt-2 border-t" style={{ borderColor: 'var(--color-surface-2)' }}>
                      <p className="font-semibold mb-1" style={{ color: 'var(--color-text-tertiary)' }}>
                        Component Hierarchy:
                      </p>
                      <pre className="text-[11px] whitespace-pre-wrap opacity-75">
                        {errorInfo.componentStack}
                      </pre>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Brand Footer */}
        <p
          className="text-center text-xs mt-6"
          style={{ color: 'var(--color-text-tertiary)' }}
        >
          WeatherPulse © {new Date().getFullYear()} · Reliable & Resilient Weather Forecasting
        </p>
      </div>
    </div>
  );
}
