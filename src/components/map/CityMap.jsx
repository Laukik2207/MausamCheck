import { useEffect, memo } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/Card';
import { getAQILevel, aqiColorScale } from '../aqi/AQIIndicator';

// Fix Leaflet default marker icon issue in React
delete L.Icon.Default.prototype._getIconUrl;

L.Icon.Default.mergeOptions({
    iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
    iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Create custom colored marker based on AQI
const createCustomIcon = (colorClass) => {
    // Extract hex color based on tailwind class approximation for markers
    let color = '#3b82f6'; // default blue
    if (colorClass.includes('green')) color = '#22c55e';
    if (colorClass.includes('yellow')) color = '#eab308';
    if (colorClass.includes('orange')) color = '#f97316';
    if (colorClass.includes('red')) color = '#ef4444';
    if (colorClass.includes('purple')) color = '#a855f7';
    if (colorClass.includes('rose')) color = '#881337';

    return new L.DivIcon({
        className: 'custom-leaflet-icon',
        html: `<div style="background-color: ${color}; width: 20px; height: 20px; border-radius: 50%; border: 3px solid white; box-shadow: 0 4px 6px rgba(0,0,0,0.3);"></div>`,
        iconSize: [20, 20],
        iconAnchor: [10, 10],
    });
};

function ChangeView({ center, zoom }) {
    const map = useMap();
    useEffect(() => {
        if (!center || !Array.isArray(center) || center.length < 2) return;

        const lat = parseFloat(center[0]);
        const lon = parseFloat(center[1]);

        // Strict guard against NaN passing into Leaflet
        if (isNaN(lat) || isNaN(lon) || typeof lat !== 'number' || typeof lon !== 'number') {
            return;
        }

        try {
            map.flyTo([lat, lon], zoom, {
                duration: 1.5
            });
        } catch (err) {
            console.warn('Leaflet flyTo skipped due to error:', err);
        }
    }, [center, zoom, map]);
    return null;
}

function CityMapBase({ lat, lon, city, aqiData, className }) {
    const parsedLat = parseFloat(lat);
    const parsedLon = parseFloat(lon);

    if (isNaN(parsedLat) || isNaN(parsedLon)) {
        console.warn('CityMap: Invalid or missing coordinates:', { lat, lon });
        return null;
    }

    const aqiValue = aqiData?.current?.us_aqi || aqiData?.current?.european_aqi || 0;
    const level = getAQILevel(aqiValue);
    const aqiDetails = aqiColorScale[level];

    const icon = createCustomIcon(aqiDetails.color);

    return (
        <Card className={className}>
            <CardHeader className="pb-2">
                <CardTitle className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                    Air Quality Map
                </CardTitle>
            </CardHeader>
            <CardContent className="h-[300px] rounded-xl overflow-hidden relative p-0 m-6 mt-0 border border-white/10 shadow-inner">
                <MapContainer
                    center={[parsedLat, parsedLon]}
                    zoom={11}
                    scrollWheelZoom={false}
                    className="h-full w-full z-0"
                >
                    <ChangeView center={[parsedLat, parsedLon]} zoom={11} />
                    <TileLayer
                        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                        url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
                    />
                    <Marker position={[parsedLat, parsedLon]} icon={icon}>
                        <Popup>
                            <div className="text-center font-sans">
                                <p className="font-bold text-lg leading-tight mb-1">{city}</p>
                                <div className={`inline-block px-2 py-1 rounded-md text-white font-bold text-xs ${aqiDetails.color}`}>
                                    AQI: {aqiValue} ({aqiDetails.label})
                                </div>
                            </div>
                        </Popup>
                    </Marker>
                </MapContainer>
            </CardContent>
        </Card>
    );
}

// Map only needs to re-render if coordinates change or new AQI data arrives
export const CityMap = memo(CityMapBase, (prevProps, nextProps) => {
    if (prevProps.lat !== nextProps.lat) return false;
    if (prevProps.lon !== nextProps.lon) return false;
    if (prevProps.aqiData?.current?.time !== nextProps.aqiData?.current?.time) return false;
    return true;
});
