import React, { useRef, useEffect, useState } from 'react';
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';

// Token de Mapbox
const MAPBOX_TOKEN = 'pk.eyJ1IjoiZGFybWlucmMiLCJhIjoiY21meWZobjJ4MGxlcTJqbjd5d3N1ZHRlbiJ9.YRD3avTmRps_SLrU1jx7ng';
mapboxgl.accessToken = MAPBOX_TOKEN;

// Configurar Mapbox para desarrollo
if (typeof window !== 'undefined') {
    // Deshabilitar telemetría para evitar ERR_BLOCKED_BY_CLIENT
    mapboxgl.prewarm();
}

interface MapboxMapProps {
    geojson: string;
    className?: string;
    style?: React.CSSProperties;
}

const MapboxMap: React.FC<MapboxMapProps> = ({ geojson, className, style }) => {
    const mapContainer = useRef<HTMLDivElement>(null);
    const map = useRef<mapboxgl.Map | null>(null);
    const [lng, setLng] = useState(-70.9);
    const [lat, setLat] = useState(42.35);
    const [zoom, setZoom] = useState(12);
    const [mapError, setMapError] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        if (!mapContainer.current) return;

        try {
            // Parse GeoJSON
            let routeGeoJSON;
            try {
                routeGeoJSON = typeof geojson === 'string' ? JSON.parse(geojson) : geojson;
            } catch (error) {
                console.error('Error parsing GeoJSON:', error);
                return;
            }

            // Calculate bounds from GeoJSON
            let bounds: mapboxgl.LngLatBounds | null = null;
            if (routeGeoJSON && routeGeoJSON.coordinates) {
                bounds = new mapboxgl.LngLatBounds();

                if (routeGeoJSON.type === 'LineString') {
                    routeGeoJSON.coordinates.forEach((coord: [number, number]) => {
                        bounds!.extend(coord);
                    });
                } else if (routeGeoJSON.type === 'MultiLineString') {
                    routeGeoJSON.coordinates.forEach((line: [number, number][]) => {
                        line.forEach((coord: [number, number]) => {
                            bounds!.extend(coord);
                        });
                    });
                }

                if (bounds && !bounds.isEmpty()) {
                    const center = bounds.getCenter();
                    setLng(center.lng);
                    setLat(center.lat);
                }
            }

            // Initialize map
            map.current = new mapboxgl.Map({
                container: mapContainer.current,
                style: 'mapbox://styles/mapbox/streets-v12',
                center: [lng, lat],
                zoom: zoom,
                accessToken: MAPBOX_TOKEN,
                attributionControl: false,
                collectResourceTiming: false, // Disable telemetry to avoid ERR_BLOCKED_BY_CLIENT
                transformRequest: (url: string) => {
                    // Ensure token is added to all requests
                    if (url.indexOf('mapbox.com') !== -1) {
                        return {
                            url: url.indexOf('?') !== -1
                                ? `${url}&access_token=${MAPBOX_TOKEN}`
                                : `${url}?access_token=${MAPBOX_TOKEN}`
                        };
                    }
                    return { url };
                }
            });

            // Add navigation controls
            map.current.addControl(new mapboxgl.NavigationControl(), 'top-right');

            // Handle map errors
            map.current.on('error', (e) => {
                console.error('Mapbox error:', e);
                setMapError('Error al cargar el mapa');
                setIsLoading(false);
            });

            map.current.on('load', () => {
                if (!map.current) return;
                setIsLoading(false);

                // Add route source
                map.current.addSource('route', {
                    type: 'geojson',
                    data: {
                        type: 'Feature',
                        properties: {},
                        geometry: routeGeoJSON
                    }
                });

                // Add route layer
                map.current.addLayer({
                    id: 'route',
                    type: 'line',
                    source: 'route',
                    layout: {
                        'line-join': 'round',
                        'line-cap': 'round'
                    },
                    paint: {
                        'line-color': '#667eea',
                        'line-width': 4,
                        'line-opacity': 0.8
                    }
                });

                // Add start and end markers
                if (routeGeoJSON && routeGeoJSON.coordinates && routeGeoJSON.coordinates.length > 0) {
                    const coordinates = routeGeoJSON.coordinates;
                    const start = coordinates[0];
                    const end = coordinates[coordinates.length - 1];

                    // Start marker
                    new mapboxgl.Marker({ color: '#10dc60' })
                        .setLngLat(start)
                        .setPopup(new mapboxgl.Popup().setText('Inicio'))
                        .addTo(map.current);

                    // End marker
                    new mapboxgl.Marker({ color: '#f04141' })
                        .setLngLat(end)
                        .setPopup(new mapboxgl.Popup().setText('Final'))
                        .addTo(map.current);
                }

                // Fit map to route bounds
                if (bounds && !bounds.isEmpty()) {
                    map.current.fitBounds(bounds, {
                        padding: { top: 20, bottom: 20, left: 20, right: 20 }
                    });
                }
            });

            // Update state on map movement
            map.current.on('move', () => {
                if (!map.current) return;
                setLng(parseFloat(map.current.getCenter().lng.toFixed(4)));
                setLat(parseFloat(map.current.getCenter().lat.toFixed(4)));
                setZoom(parseFloat(map.current.getZoom().toFixed(2)));
            });

        } catch (error) {
            console.error('Error initializing map:', error);
            setMapError('Error al inicializar el mapa');
            setIsLoading(false);
        }

        // Cleanup
        return () => {
            if (map.current) {
                map.current.remove();
            }
        };
    }, [geojson]);

    const containerStyle = {
        width: '100%',
        height: '300px',
        borderRadius: '8px',
        overflow: 'hidden',
        ...style
    };

    if (mapError) {
        return (
            <div className={className} style={{ ...containerStyle, display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#f5f5f5', border: '1px solid #ddd' }}>
                <div style={{ textAlign: 'center', color: '#666' }}>
                    <div style={{ fontSize: '2em', marginBottom: '8px' }}>🗺️</div>
                    <div style={{ fontSize: '0.9em' }}>Mapa no disponible</div>
                    <div style={{ fontSize: '0.8em', opacity: 0.7 }}>Verifica tu conexión a Internet</div>
                </div>
            </div>
        );
    }

    if (isLoading) {
        return (
            <div className={className} style={{ ...containerStyle, display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#f5f5f5' }}>
                <div style={{ textAlign: 'center', color: '#666' }}>
                    <div style={{ fontSize: '1em' }}>Cargando mapa...</div>
                </div>
            </div>
        );
    }

    return (
        <div
            ref={mapContainer}
            className={className}
            style={containerStyle}
        />
    );
};

export default MapboxMap;