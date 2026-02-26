import { format } from "date-fns";

export const formatTemperature = (temp) => {
    return `${Math.round(temp)}°C`;
};

export const formatTime = (timestamp) => {
    return format(new Date(timestamp * 1000), "h:mm a");
};

export const formatDate = (timestamp) => {
    return format(new Date(timestamp * 1000), "EEE, MMM d");
};

export const getDayName = (timestamp) => {
    return format(new Date(timestamp * 1000), "EEE");
};
