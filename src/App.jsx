// ========================================
// WeatherPulse — Root Application
// ========================================

import { useCallback } from 'react';
import { SettingsProvider } from './context/SettingsContext';
import { WeatherProvider, useWeatherContext } from './context/WeatherContext';
import ErrorBoundary from './components/ui/ErrorBoundary';
import OfflineIndicator from './components/ui/OfflineIndicator';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import EmptyState from './components/ui/EmptyState';
import ErrorState from './components/ui/ErrorState';
import LoadingSkeleton from './components/ui/LoadingSkeleton';
import WeatherBackground from './components/weather/WeatherBackground';
import CurrentWeather from './components/weather/CurrentWeather';
import HourlyForecast from './components/weather/HourlyForecast';
import DailyForecast from './components/weather/DailyForecast';
import WeatherMetrics from './components/weather/WeatherMetrics';
import SunriseSunset from './components/weather/SunriseSunset';
import AirQuality from './components/weather/AirQuality';
import TemperatureChart from './components/weather/TemperatureChart';
import WindCard from './components/weather/WindCard';
import FavoriteLocations from './components/search/FavoriteLocations';
import RecentSearches from './components/search/RecentSearches';
import SoundPlayer from './components/ui/SoundToggle';

export default function App() {
  return (
    <ErrorBoundary>
      <SettingsProvider>
        <WeatherProvider>
          <AppShell />
        </WeatherProvider>
      </SettingsProvider>
    </ErrorBoundary>
  );
}

function AppShell() {
  const { current, airQuality, loading, error, refreshWeather } = useWeatherContext();

  const handleSearchFocus = useCallback(() => {
    // Focus the search input in the header
    const input = document.querySelector('input[aria-label="Search for a city"]');
    if (input) {
      input.focus();
      input.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, []);

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ background: 'var(--color-bg-primary)' }}
    >
      {/* Weather-aware atmosphere overlay */}
      {current && (
        <WeatherBackground
          condition={current.condition}
          sunrise={current.sunrise}
          sunset={current.sunset}
          dt={current.dt}
        />
      )}

      {/* Ambient sound player */}
      {current && <SoundPlayer condition={current.condition} />}

      {/* Header */}
      <Header />

      {/* Main Content */}
      <main
        className="flex-1 relative z-10 mx-auto w-full px-3 sm:px-6 py-4 sm:py-6"
        style={{ maxWidth: 'var(--max-width)' }}
      >
        {/* Favorites & Recent — shown above dashboard */}
        <div className="mb-5 space-y-4">
          <FavoriteLocations />
          {!current && <RecentSearches />}
        </div>

        {/* Error State */}
        {error && !loading && (
          <ErrorState
            message={error}
            onRetry={refreshWeather}
            onSearchFocus={handleSearchFocus}
          />
        )}

        {/* Loading State */}
        {loading && !current && (
          <LoadingSkeleton />
        )}

        {/* Empty State */}
        {!current && !loading && !error && (
          <EmptyState onSearchFocus={handleSearchFocus} />
        )}

        {/* Weather Dashboard */}
        {current && !error && (
          <WeatherDashboard
            current={current}
            airQuality={airQuality}
            loading={loading}
          />
        )}
      </main>

      {/* Footer */}
      <Footer />

      {/* Offline Indicator */}
      <OfflineIndicator />
    </div>
  );
}

function WeatherDashboard({ current, airQuality, loading }) {
  return (
    <div className="space-y-5">
      {/* Loading overlay on refresh */}
      {loading && (
        <div
          className="fixed top-16 left-1/2 -translate-x-1/2 z-40 px-4 py-2 rounded-full text-xs font-medium animate-slide-down"
          style={{
            background: 'var(--color-bg-elevated)',
            border: '1px solid var(--color-border)',
            color: 'var(--color-text-secondary)',
            boxShadow: 'var(--shadow-lg)',
          }}
        >
          Updating weather...
        </div>
      )}

      {/* Hero: Current Weather */}
      <CurrentWeather data={current} />

      {/* Hourly Forecast */}
      <HourlyForecast />

      {/* Two-Column Grid: Daily + Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <DailyForecast />
        <TemperatureChart />
      </div>

      {/* Weather Metrics */}
      <WeatherMetrics />

      {/* Two-Column Grid: Wind + Sunrise/Sunset */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <WindCard data={current} />
        <SunriseSunset
          sunrise={current.sunrise}
          sunset={current.sunset}
          dt={current.dt}
          timezone={current.timezone}
        />
      </div>

      {/* Air Quality */}
      <AirQuality data={airQuality} />
    </div>
  );
}
