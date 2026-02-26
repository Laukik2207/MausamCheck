import { useState, useCallback } from 'react';
import { weatherApi } from '../services/api';
import { getFromCache, setInCache } from '../utils/cache';
import axios from 'axios';

export function useGeocode() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const getCoordinates = useCallback(async (cityName, signal) => {
        if (!cityName || cityName.trim() === '') return null;

        const query = cityName.trim();
        const cacheKey = `geocode_${query.toLowerCase()}`;

        // Check cache first
        const cachedData = getFromCache(cacheKey);
        if (cachedData) {
            return cachedData;
        }

        setLoading(true);
        setError(null);

        try {
            const apiKey = import.meta.env.VITE_OPENWEATHER_API_KEY;
            if (!apiKey) {
                throw new Error('OpenWeather API Key is missing.');
            }

            // Using OpenWeatherMap's Geocoding API instead of maps.co
            const url = `https://api.openweathermap.org/geo/1.0/direct?q=${encodeURIComponent(query)}&limit=1&appid=${apiKey}`;

            const response = await weatherApi.get(url, { signal });

            if (response.data && response.data.length > 0) {
                // Take the first result
                const result = {
                    lat: response.data[0].lat,
                    lon: response.data[0].lon,
                    name: response.data[0].name,
                    fullName: `${response.data[0].name}${response.data[0].state ? `, ${response.data[0].state}` : ''}, ${response.data[0].country}`,
                };

                setInCache(cacheKey, result);
                setLoading(false);
                return result;
            } else {
                throw new Error('City not found');
            }
        } catch (err) {
            if (axios.isCancel(err)) {
                console.log('Geocode request cancelled');
                return null;
            }
            console.error('Geocode error:', err);
            // Determine if it is a 401 error
            if (err.response && err.response.status === 401) {
                setError('Unauthorized: Invalid API key or key needs time to activate (can take up to a few hours for new OpenWeatherMap keys).');
            } else {
                setError(err.response?.data?.error || err.response?.data?.message || err.message || 'Failed to find location');
            }
            setLoading(false);
            return null;
        }
    }, []);

    return { getCoordinates, loading, error };
}
