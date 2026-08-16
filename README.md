# ☀️ WeatherPulse — Modern Weather Dashboard

A responsive weather application that delivers real-time meteorological forecasts, multi-day predictions, interactive temperature trends, and audio-visual weather effects.

🔗 **Live Demo:** [weather-pulse-lokeshsain.vercel.app](https://weather-pulse-lokeshsain.vercel.app)

---

## ✨ Features

* **Real-Time Weather Data:** Search and retrieve live temperature, humidity, wind speed, pressure, and visibility metrics for cities worldwide.
* **Interactive Data Visualizations:** Dynamic temperature trends and forecast comparisons rendered via Recharts.
* **Rich Visual & Audio Feedback:** Lottie weather animations with ambient audio effects powered by Howler.js.
* **Smooth UI Transitions:** Micro-interactions and fluid motion powered by Framer Motion.
* **Responsive Layout:** Tailored for seamless desktop, tablet, and mobile viewing.

---

## 🛠️ Tech Stack

* **Frontend Framework:** React 19 (JavaScript)
* **Build Tool:** Vite 6
* **Styling:** Tailwind CSS v4
* **Animations:** Framer Motion, Lottie React
* **Data Visualization:** Recharts
* **Icons:** Lucide React
* **Audio:** Howler.js

---

## 📁 Project Structure

```
WeatherPulse/
├── public/              # Static assets & icons
├── src/
│   ├── assets/          # Lottie animations & audio tracks
│   ├── components/      # UI components (forecast cards, charts, search bar)
│   ├── App.jsx          # Main application component
│   ├── main.jsx         # Application entry point
│   └── index.css        # Global Tailwind styles
├── eslint.config.js     # ESLint configuration
├── vite.config.js       # Vite build configuration
├── package.json         # Project metadata & dependencies
└── .env.example         # Sample environment variables
```

---

## 🚀 Getting Started

### Prerequisites

* **Node.js:** v18.0.0 or higher
* **npm:** v9.0.0 or higher
* **OpenWeatherMap API Key:** Free account at [openweathermap.org](https://openweathermap.org/)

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
   VITE_WEATHER_API_KEY=your_openweathermap_api_key_here
   ```

4. **Start the local development server:**
   ```bash
   npm run dev
   ```

5. **Build for production:**
   ```bash
   npm run build
   ```

6. **Preview the production build:**
   ```bash
   npm run preview
   ```

---

## 📄 License

This project is available for personal and educational use.
