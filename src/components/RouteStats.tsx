import React from 'react';
import {
    IonText,
    IonIcon
} from '@ionic/react';
import {
    footsteps,
    time,
    speedometer,
    trendingUp
} from 'ionicons/icons';
import { Route } from '../types/route';
import { formatDistance, formatDuration, formatPace, formatElevation } from '../utils/routeHelpers';

interface RouteStatsProps {
    route: Route;
}

const RouteStats: React.FC<RouteStatsProps> = ({ route }) => {
    // Calcular estadísticas adicionales
    const avgSpeed = (route.distance_meters / 1000) / (route.duration_seconds / 3600); // km/h
    const calories = Math.round((route.duration_seconds / 60) * 12); // Estimación básica

    return (
        <div className="route-stats-section">
            <div className="stats-header">
                <IonText>
                    <h3>Estadísticas Detalladas</h3>
                </IonText>
            </div>

            <div className="detailed-stats-grid">
                <div className="stat-group primary-stats">
                    <div className="stat-item-detailed">
                        <IonIcon icon={footsteps} color="primary" />
                        <div className="stat-info">
                            <span className="stat-value">{formatDistance(route.distance_meters)}</span>
                            <span className="stat-label">Distancia Total</span>
                        </div>
                    </div>

                    <div className="stat-item-detailed">
                        <IonIcon icon={time} color="secondary" />
                        <div className="stat-info">
                            <span className="stat-value">{formatDuration(route.duration_seconds)}</span>
                            <span className="stat-label">Tiempo Total</span>
                        </div>
                    </div>

                    <div className="stat-item-detailed">
                        <IonIcon icon={speedometer} color="tertiary" />
                        <div className="stat-info">
                            <span className="stat-value">{formatPace(route.avg_pace_seconds_per_km)}</span>
                            <span className="stat-label">Ritmo Promedio</span>
                        </div>
                    </div>

                    {route.elevation_gain_meters && (
                        <div className="stat-item-detailed">
                            <IonIcon icon={trendingUp} color="success" />
                            <div className="stat-info">
                                <span className="stat-value">{formatElevation(route.elevation_gain_meters)}</span>
                                <span className="stat-label">Elevación</span>
                            </div>
                        </div>
                    )}
                </div>

                <div className="stat-group secondary-stats">
                    <div className="stat-row">
                        <span className="stat-label-secondary">Velocidad promedio</span>
                        <span className="stat-value-secondary">{avgSpeed.toFixed(1)} km/h</span>
                    </div>

                    <div className="stat-row">
                        <span className="stat-label-secondary">Calorías estimadas</span>
                        <span className="stat-value-secondary">{calories} kcal</span>
                    </div>

                    <div className="stat-row">
                        <span className="stat-label-secondary">Ritmo por km</span>
                        <span className="stat-value-secondary">{formatPace(route.avg_pace_seconds_per_km)}</span>
                    </div>

                    {route.elevation_gain_meters && (
                        <div className="stat-row">
                            <span className="stat-label-secondary">Elevación por km</span>
                            <span className="stat-value-secondary">
                                {Math.round(route.elevation_gain_meters / (route.distance_meters / 1000))}m/km
                            </span>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default RouteStats;