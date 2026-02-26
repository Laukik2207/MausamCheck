// In-memory cache for API results
const cacheStore = new Map();

/**
 * Get item from cache
 * @param {string} key Cache key
 * @returns {any|null} Cached data or null if expired/not found
 */
export const getFromCache = (key) => {
    if (!cacheStore.has(key)) return null;

    const { data, expiry } = cacheStore.get(key);
    if (Date.now() > expiry) {
        cacheStore.delete(key);
        return null;
    }

    return data;
};

/**
 * Set item in cache
 * @param {string} key Cache key
 * @param {any} data Data to cache
 * @param {number} ttl Time to live in milliseconds (default 5 minutes)
 */
export const setInCache = (key, data, ttl = 5 * 60 * 1000) => {
    cacheStore.set(key, {
        data,
        expiry: Date.now() + ttl
    });
};

/**
 * Clear specific cache key or entire cache
 */
export const clearCache = (key = null) => {
    if (key) {
        cacheStore.delete(key);
    } else {
        cacheStore.clear();
    }
};
