import axios from 'axios';

// OpenWeatherMap API for Weather & Forecast
export const weatherApi = axios.create({
    baseURL: 'https://api.openweathermap.org/data/2.5',
});

// Geocode maps.co API
export const geocodeApi = axios.create({
    baseURL: 'https://geocode.maps.co',
});

// Open-Meteo Air Quality API (No API Key Required)
export const aqiApi = axios.create({
    baseURL: 'https://air-quality-api.open-meteo.com/v1',
});
