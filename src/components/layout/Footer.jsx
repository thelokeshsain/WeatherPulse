// ========================================
// WeatherPulse — Footer
// ========================================

export default function Footer() {
  return (
    <footer
      className="mt-12 pb-6 text-center"
      style={{ color: 'var(--color-text-tertiary)' }}
    >
      <p className="text-xs">
        Created by{' '}
        <a
          href="https://lokeshsain.vercel.app/"
          target="_blank"
          rel="noreferrer"
          className="transition-colors underline decoration-dotted underline-offset-2"
          style={{ color: 'var(--color-text-secondary)' }}
        >
          Lokesh Sain
        </a>
        {' · '}
        Powered by{' '}
        <a
          href="https://openweathermap.org/"
          target="_blank"
          rel="noreferrer"
          className="transition-colors underline decoration-dotted underline-offset-2"
          style={{ color: 'var(--color-text-secondary)' }}
        >
          OpenWeather
        </a>
      </p>
    </footer>
  );
}
