import { useState, useCallback } from 'react';
import { aqiApi } from '../services/api';
import { getFromCache, setInCache } from '../utils/cache';
import axios from 'axios';

export function useAQI() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const getAQI = useCallback(async (lat, lon, signal) => {
        if (lat === undefined || lon === undefined) return null;

        const cacheKey = `aqi_${lat.toFixed(4)}_${lon.toFixed(4)}`;

        const cachedData = getFromCache(cacheKey);
        if (cachedData) {
            return cachedData;
        }

        setLoading(true);
        setError(null);

        try {
            // Fetch current AQI and pollutants, as well as hourly forecast for today to show trend
            // Open-Meteo Air Quality doesn't require an API key
            const response = await aqiApi.get(
                `/air-quality?latitude=${lat}&longitude=${lon}&current=european_aqi,us_aqi,pm10,pm2_5,carbon_monoxide,nitrogen_dioxide,sulphur_dioxide,ozone&hourly=european_aqi,us_aqi`,
                { signal }
            );

            const result = response.data;
            setInCache(cacheKey, result);
            setLoading(false);
            return result;
        } catch (err) {
            if (axios.isCancel(err)) {
                console.log('AQI request cancelled');
                return null;
            }
            console.error('AQI fetching error:', err);
            setError(err.response?.data?.error || err.message || 'Failed to fetch AQI data');
            setLoading(false);
            return null;
        }
    }, []);

    return { getAQI, loading, error };
}
