# ☀️ WeatherPulse — Modern Weather Dashboard

> A production-grade, highly responsive, aesthetic weather application delivering real-time forecasts, multi-day predictions, interactive temperature trend charts, air quality metrics, and ambient audio soundscapes.

[![React](https://img.shields.io/badge/React-19.0.0-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-6.3.5-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-v4.1-38B2AC?logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

---

## ✨ Features

- **⚡ Real-Time Weather Intelligence**: Current conditions, high/low range, relative humidity, pressure, visibility, cloud cover, and calculated dew point.
- **🔍 Smart City Autocomplete & GPS Geolocation**: Debounced city lookup worldwide with automatic country and state resolution, plus one-click device location detection.
- **📅 Interactive Multi-Day Forecast**: 5 to 6-day forecast with daily temperature range bars. **Click any day** to dynamically view that specific day's hourly breakdown and temperature curve!
- **⏱️ 24-Hour & Day-Specific Hourly Forecast**: Smooth horizontal scrolling view with weather condition icons, temperatures, and precipitation probabilities.
- **📈 Dynamic Temperature Trend Charts**: Interactive Recharts area chart with custom gradients, tooltips, and automatic domain scaling for selected days or rolling 24 hours.
- **🧭 Live Wind Compass**: Real-time wind speed, cardinal direction needle rotation, and gust velocity.
- **🌅 SVG Daylight Arc**: Custom solar trajectory calculating current sun position, daylight duration, sunrise, and sunset times.
- **🍃 Air Quality Index (AQI)**: Color-coded air quality status with detailed pollutant measurements (PM2.5, PM10, O₃, NO₂, SO₂, CO).
- **🎧 Ambient Weather Soundscapes**: Contextual background audio (rain, clear, thunderstorm, snow, fog) powered by Howler.js with smooth cross-fades.
- **🌓 Dark & Light Themes**: Curated HSL glassmorphic design system with system preference detection and flash-free theme persistence.
- **⭐ Favorites & Search History**: Quick-access chip navigation for saved cities and recent queries stored safely in `localStorage`.
- **🛡️ Resilient Error Boundary & Offline Mode**: Graceful error recovery with diagnostic reporting, session cache reset, and non-intrusive offline banners.

---

## 🛠️ Tech Stack

- **Framework**: [React 19](https://react.dev/) + [Vite 6](https://vitejs.dev/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) + Custom Glassmorphism CSS Design Tokens
- **Data Visualizations**: [Recharts](https://recharts.org/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Audio Engine**: [Howler.js](https://howlerjs.com/)
- **Weather API**: [OpenWeatherMap API](https://openweathermap.org/api) (Current Weather, 5-Day Forecast, Air Pollution, Geocoding)

---

## 📁 Project Structure

```
src/
├── assets/                  # Icons and ambient sound audio files
│   └── sounds/              # Condition-based weather audio files (mp3)
├── components/
│   ├── layout/              # Header (with Home Logo & Controls) and Footer
│   ├── search/              # SearchBar, Autocomplete, Favorites & Recent
│   ├── weather/             # CurrentWeather, HourlyForecast, DailyForecast,
│   │                        # TemperatureChart, WindCard, SunriseSunset, AirQuality
│   ├── ui/                  # ErrorBoundary, ErrorPage, LoadingSkeleton,
│   │                        # ThemeToggle, UnitToggle, SettingsPanel, SoundToggle
│   └── shared/              # Reusable MetricCard components
├── context/                 # Context Providers & core definitions
│   ├── SettingsContext.jsx  # Global settings (Units, Theme, Sound, Favorites)
│   └── WeatherContext.jsx   # Weather state & selected forecast day tracking
├── hooks/                   # Custom React hooks (useWeather, useGeolocation, useTheme, etc.)
├── services/                # API layer (weatherApi.js, geocodingApi.js) with 5-min caching
└── utils/                   # Constants, date formatting, and weather calculation formulas
```

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (version 18 or newer)
- An OpenWeather API key ([Get one free here](https://openweathermap.org/api))

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/Weather-App.git
cd Weather-App
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the root directory:

```bash
cp .env.example .env
```

Add your OpenWeather API key to `.env`:

```env
VITE_OPENWEATHER_API_KEY=your_openweather_api_key_here
```

### 4. Run the development server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### 5. Build for production

```bash
npm run build
```

---

## ⚙️ Configuration & Customization

| Setting | Options | Storage Key | Default |
|---|---|---|---|
| **Theme** | `dark` / `light` | `weatherpulse-theme` | System / Dark |
| **Units** | `metric` (°C, km/h) / `imperial` (°F, mph) | `weatherpulse-units` | `metric` |
| **Ambient Sounds** | `true` / `false` | `weatherpulse-sound` | `false` |
| **Favorites** | Array of saved locations | `weatherpulse-favorites` | `[]` |

---

## 📄 License

This project is licensed under the MIT License — see the [LICENSE](LICENSE) file for details.

---

## 👨‍💻 Author

Created with care by **[Lokesh Sain](https://lokeshsain.vercel.app/)**  
Data provided by **[OpenWeather](https://openweathermap.org/)**
