# MausamCheck - Weather & Air Quality Intelligence Platform

A modern, glassmorphic analytics platform providing real-time weather, 5-day forecasts, and detailed air quality insights.

## Features

- **Real-time Weather & Forecast**: Integration with OpenWeatherMap.
- **Air Quality Analytics**: PM2.5, PM10, and European/US AQI via Open-Meteo.
- **Comparison Mode**: Compare weather and AQI between two different cities side-by-side.
- **Dynamic Theming**: Smart Day/Night cycle with animated transitions and backgrounds based on current time/weather.
- **Glassmorphism UI**: Premium, modern interface built with Tailwind CSS.
- **Responsive**: Fully mobile-first design.

## Tech Stack

- **Framework**: React 18 / Vite
- **Styling**: Tailwind CSS
- **Routing**: React Router v6
- **Data Fetching**: Axios
- **Charts**: Recharts
- **Icons**: Lucide React

## Local Development

1. Clone the repository natively.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up environment variables:
   Copy `.env.example` to `.env` and configure your API keys.
   ```bash
   VITE_OPENWEATHER_API_KEY="your_api_key_here"
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```

## API Keys Required

1. **OpenWeatherMap API Key**: Needed for current weather and 5-day forecasts. Get it from [openweathermap.org](https://openweathermap.org/api).
2. **Open-Meteo API**: Used for Air Quality (No key required for standard usage).
3. **Geocode maps.co**: Used for city name to lat/lon resolution (No key required for standard usage).

## Deployment (Vercel)

This application is ready to be deployed on Vercel.

1. Push your code to a GitHub repository.
2. Import the project into Vercel.
3. Add the `VITE_OPENWEATHER_API_KEY` to the Environment Variables in the Vercel project settings.
4. Deploy! Vite configuration takes care of the automated build process (`npm run build`).
