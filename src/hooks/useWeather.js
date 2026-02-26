import { useState, useCallback } from 'react';
import { weatherApi } from '../services/api';
import { getFromCache, setInCache } from '../utils/cache';
import axios from 'axios';

export function useWeather() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const getWeather = useCallback(async (lat, lon, signal) => {
        if (lat === undefined || lon === undefined) return null;

        // We fetch current weather and forecast in parallel
        const cacheKey = `weather_${lat.toFixed(4)}_${lon.toFixed(4)}`;

        const cachedData = getFromCache(cacheKey);
        if (cachedData) {
            return cachedData;
        }

        setLoading(true);
        setError(null);

        try {
            const apiKey = import.meta.env.VITE_OPENWEATHER_API_KEY;
            if (!apiKey) {
                throw new Error('OpenWeather API Key is missing. Check .env file.');
            }

            // Fetch both current weather and 5-day forecast
            const [currentRes, forecastRes] = await Promise.all([
                weatherApi.get(`/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`, { signal }),
                weatherApi.get(`/forecast?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`, { signal })
            ]);

            const result = {
                current: currentRes.data,
                forecast: forecastRes.data,
            };

            setInCache(cacheKey, result);
            setLoading(false);
            return result;
        } catch (err) {
            if (axios.isCancel(err)) {
                console.log('Weather request cancelled');
                return null;
            }
            console.error('Weather fetching error:', err);
            setError(err.response?.data?.message || err.message || 'Failed to fetch weather data');
            setLoading(false);
            return null;
        }
    }, []);

    return { getWeather, loading, error };
}
