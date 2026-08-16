# WeatherPulse — Weather Dashboard

A weather application that displays real-time weather forecasts, multi-day predictions, temperature trend charts, and atmospheric animations using the OpenWeatherMap API.

🔗 **Live Demo:** [weather-pulse-lokeshsain.vercel.app](https://weather-pulse-lokeshsain.vercel.app)

---

## Features

* **Weather Lookups:** Retrieve temperature, humidity, wind speed, pressure, and visibility metrics by city name.
* **Forecast Charts:** Temperature trend visualizer powered by Recharts.
* **Animations & Audio:** Lottie weather animations with audio effects powered by Howler.js.
* **UI Interactions:** Motion transitions powered by Framer Motion.
* **Responsive Layout:** Compatible with desktop, tablet, and mobile viewports.

---

## Tech Stack

* **Frontend:** React 19
* **Build Tool:** Vite 6
* **Styling:** Tailwind CSS v4
* **Charts:** Recharts
* **Animations:** Framer Motion, Lottie React
* **Audio:** Howler.js
* **Icons:** Lucide React
* **API:** OpenWeatherMap API

---

## Project Structure

```
WeatherPulse/
├── public/
├── src/
│   ├── assets/          # Audio tracks & Lottie JSON files
│   ├── components/      # UI, layout, and forecast chart components
│   ├── context/         # SettingsContext & WeatherContext
│   ├── App.jsx          # Root application component
│   ├── main.jsx         # Entry point
│   └── index.css        # Tailwind CSS imports
├── eslint.config.js     # ESLint configuration
├── vite.config.js       # Vite configuration
├── package.json
└── .env.example
```

---

## Getting Started

### Prerequisites

* Node.js (v18.0.0 or higher)
* npm
* OpenWeatherMap API key (free account at [openweathermap.org](https://openweathermap.org/api))

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/thelokeshsain/WeatherPulse.git
   cd WeatherPulse
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure environment variables:**
   Create a `.env` file in the root directory:
   ```env
   VITE_OPENWEATHER_API_KEY=your_openweather_api_key_here
   ```

4. **Start local development server:**
   ```bash
   npm run dev
   ```

5. **Build for production:**
   ```bash
   npm run build
   ```
