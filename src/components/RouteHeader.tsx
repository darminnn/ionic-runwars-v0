import React from 'react';
import {
    IonText,
    IonAvatar,
    IonIcon
} from '@ionic/react';
import {
    footsteps,
    time,
    speedometer,
    calendar
} from 'ionicons/icons';
import { Route } from '../types/route';
import { formatDistance, formatDuration, formatPace, getRelativeTime } from '../utils/routeHelpers';

interface RouteHeaderProps {
    route: Route;
}

const RouteHeader: React.FC<RouteHeaderProps> = ({ route }) => {
    return (
        <div className="route-header-section">
            {/* Imagen principal si existe */}
            {route.photo_url && (
                <div className="route-hero-image">
                    <img src={route.photo_url} alt={route.name} />
                </div>
            )}

            {/* Header con información básica */}
            <div className="route-header-content">
                <div className="route-title-section">
                    <IonText>
                        <h1 className="route-title">{route.name}</h1>
                    </IonText>

                    <div className="route-author">
                        <IonAvatar className="author-avatar">
                            <img
                                src={route.avatar_url || `https://ui-avatars.com/api/?name=${route.first_name}+${route.last_name}&background=667eea&color=ffffff`}
                                alt={`${route.first_name} ${route.last_name}`}
                            />
                        </IonAvatar>
                        <div className="author-details">
                            <IonText>
                                <p className="author-name">Por {route.first_name} {route.last_name}</p>
                            </IonText>
                            <IonText color="medium">
                                <p className="route-date">
                                    <IonIcon icon={calendar} /> {getRelativeTime(route.created_at)}
                                </p>
                            </IonText>
                        </div>
                    </div>
                </div>

                {/* Stats principales */}
                <div className="route-main-stats">
                    <div className="stat-item">
                        <IonIcon icon={footsteps} />
                        <div className="stat-content">
                            <span className="stat-value">{formatDistance(route.distance_meters)}</span>
                            <span className="stat-label">Distancia</span>
                        </div>
                    </div>
                    <div className="stat-item">
                        <IonIcon icon={time} />
                        <div className="stat-content">
                            <span className="stat-value">{formatDuration(route.duration_seconds)}</span>
                            <span className="stat-label">Tiempo</span>
                        </div>
                    </div>
                    <div className="stat-item">
                        <IonIcon icon={speedometer} />
                        <div className="stat-content">
                            <span className="stat-value">{formatPace(route.avg_pace_seconds_per_km)}</span>
                            <span className="stat-label">Ritmo</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default RouteHeader;