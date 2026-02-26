# Weather & Air Quality Analytics Dashboard

A modern, scalable React dashboard that provides detailed weather, 5-day forecasts, and air quality information for any city in the world. Features a sleek glassmorphism UI, a comparison mode for cities, and interactive visualizations using Recharts and Leaflet.

## 🚀 Features

- **Real-Time Data**: Get current weather, 5-day forecasts, and precise Air Quality Index (AQI) with pollutant breakdown (PM2.5, PM10).
- **Comparison Mode**: Compare weather and air quality for two different cities side-by-side.
- **Interactive Visualizations**: View 24-hour temperature, humidity, and AQI trends.
- **Map Integration**: Dynamic leaflet map displaying the city location with color-coded AQI markers.
- **Health Recommendations**: Get actionable health alerts based on current air quality.
- **Dark/Light Mode**: Full theming support.
- **Local Storage**: Remembers your recently searched cities.
- **Debounced Search**: Smooth API queries while typing.

## ✨ Tech Stack

- **Framework**: React 19 + Vite
- **Styling**: Tailwind CSS v4, Lucide React
- **Data Fetching**: Axios
- **Charts**: Recharts
- **Mapping**: React-Leaflet
- **APIs**:
  - OpenWeatherMap (Weather & Forecast)
  - Open-Meteo API (Air Quality)
  - Geocode.maps.co (Geocoding)

## 📦 Getting Started

### 1. Clone & Install
Ensure you have Node.js installed.
```bash
npm install
```

### 2. Configure Environment Variables
Rename `.env.example` to `.env.local` and add your API keys.
```env
VITE_OPENWEATHER_API_KEY=your_openweather_api_key_here
VITE_GEOCODE_API_KEY=your_geocode_api_key_here
```
*(Note: Geocode.maps.co works without an API key with strict rate limits. Get an API key for better performance and reliability. Open-Meteo AQI is free and requires no key.)*

### 3. Run Development Server
```bash
npm run dev
```

### 4. Build for Production
To build the app for production (e.g., Vercel deployment):
```bash
npm run build
```

## 📂 Project Architecture

- `/components/ui`: Reusable primitive components (Cards, Buttons, Inputs, Skeletons)
- `/components/weather`: Current weather and forecast displays
- `/components/aqi`: AQI indicators and health warnings
- `/components/charts`: Recharts trend visualizations
- `/components/map`: Leaflet map components
- `/hooks`: Custom React hooks (`useWeather`, `useAQI`, `useGeocode`, `useLocalStorage`, `useDarkMode`)
- `/services`: Axios instance configurations
- `/utils`: Common utilities and formatters
- `/pages`: Main routed views (Dashboard, Comparison)

## 🚀 Deployment

This Vite project is fully ready to be deployed on platforms like Vercel or Netlify. Just ensure that the environment variables (`VITE_OPENWEATHER_API_KEY`, etc.) are configured in the deployment platform's dashboard.
