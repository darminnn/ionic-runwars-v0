import React, { useState, useEffect } from 'react';
import {
    IonContent,
    IonHeader,
    IonPage,
    IonTitle,
    IonToolbar,
    IonSearchbar,
    IonCard,
    IonCardContent,
    IonCardHeader,
    IonItem,
    IonLabel,
    IonList,
    IonSpinner,
    IonIcon,
    IonChip,
    IonAvatar,
    IonText,
    IonRefresher,
    IonRefresherContent,
    IonButton,
    IonFab,
    IonFabButton
} from '@ionic/react';
import {
    footsteps,
    time,
    speedometer,
    trendingUp,
    person,
    add,
    location
} from 'ionicons/icons';
import { useAuth } from '../contexts/AuthContext';
import { useHistory } from 'react-router-dom';
import { Route } from '../types/route';
import { formatDistance, formatDuration, formatPace, formatElevation, getRelativeTime } from '../utils/routeHelpers';
import '../styles/Routes.css';

const Routes: React.FC = () => {
    const { fetchRoutes, user } = useAuth();
    const history = useHistory();

    const [routes, setRoutes] = useState<Route[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchText, setSearchText] = useState('');
    const [refreshing, setRefreshing] = useState(false);

    useEffect(() => {
        loadRoutes();
    }, []);

    const loadRoutes = async (query?: string) => {
        setLoading(true);
        try {
            const filters = query ? { q: query } : undefined;
            const fetchedRoutes = await fetchRoutes(filters);
            setRoutes(fetchedRoutes);
        } catch (error) {
            console.error('Error loading routes:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleSearch = (e: CustomEvent) => {
        const query = e.detail.value;
        setSearchText(query);
        if (query.length >= 2 || query.length === 0) {
            loadRoutes(query);
        }
    };

    const handleRefresh = async (event: CustomEvent) => {
        setRefreshing(true);
        await loadRoutes(searchText);
        setRefreshing(false);
        event.detail.complete();
    };

    const handleRouteClick = (routeId: string) => {
        history.push(`/routes/${routeId}`);
    };

    const handleCreateRoute = () => {
        history.push('/routes/create');
    };

    return (
        <IonPage>
            <IonHeader>
                <IonToolbar>
                    <IonTitle>Rutas</IonTitle>
                </IonToolbar>
            </IonHeader>
            <IonContent fullscreen>
                <IonRefresher slot="fixed" onIonRefresh={handleRefresh}>
                    <IonRefresherContent pullingText="Pull to refresh" refreshingSpinner="crescent" />
                </IonRefresher>

                <IonHeader collapse="condense">
                    <IonToolbar>
                        <IonTitle size="large">Rutas</IonTitle>
                    </IonToolbar>
                </IonHeader>

                <div className="routes-container">
                    <IonSearchbar
                        value={searchText}
                        debounce={300}
                        onIonInput={handleSearch}
                        placeholder="Buscar rutas por nombre..."
                        showClearButton="focus"
                    />

                    {loading ? (
                        <div className="loading-container">
                            <IonSpinner name="crescent" />
                            <p>Cargando rutas...</p>
                        </div>
                    ) : routes.length === 0 ? (
                        <div className="empty-state">
                            <IonIcon icon={footsteps} size="large" color="medium" />
                            <h2>No hay rutas</h2>
                            <p>
                                {searchText
                                    ? 'No se encontraron rutas que coincidan con tu búsqueda'
                                    : 'Aún no hay rutas creadas. ¡Sé el primero en crear una!'
                                }
                            </p>
                            {!searchText && (
                                <IonButton fill="outline" onClick={handleCreateRoute}>
                                    <IonIcon icon={add} slot="start" />
                                    Crear Primera Ruta
                                </IonButton>
                            )}
                        </div>
                    ) : (
                        <IonList>
                            {routes.map((route) => (
                                <IonCard key={route.id} className="route-card" button onClick={() => handleRouteClick(route.id)}>
                                    <IonCardHeader>
                                        <div className="route-header">
                                            <div className="route-info">
                                                <h2 className="route-name">{route.name}</h2>
                                                <div className="route-author">
                                                    <IonAvatar className="author-avatar">
                                                        <img
                                                            src={route.avatar_url || `https://ui-avatars.com/api/?name=${route.first_name}+${route.last_name}&background=667eea&color=ffffff`}
                                                            alt={`${route.first_name} ${route.last_name}`}
                                                        />
                                                    </IonAvatar>
                                                    <div className="author-info">
                                                        <IonText color="medium">
                                                            <p className="author-name">{route.first_name} {route.last_name}</p>
                                                        </IonText>
                                                        <IonText color="medium">
                                                            <p className="route-time">{getRelativeTime(route.created_at)}</p>
                                                        </IonText>
                                                    </div>
                                                </div>
                                            </div>
                                            {route.photo_url && (
                                                <div className="route-image">
                                                    <img src={route.photo_url} alt={route.name} />
                                                </div>
                                            )}
                                        </div>
                                    </IonCardHeader>
                                    <IonCardContent>
                                        <div className="route-stats">
                                            <IonChip className="stat-chip" color="primary">
                                                <IonIcon icon={footsteps} />
                                                <IonLabel>{formatDistance(route.distance_meters)}</IonLabel>
                                            </IonChip>
                                            <IonChip className="stat-chip" color="secondary">
                                                <IonIcon icon={time} />
                                                <IonLabel>{formatDuration(route.duration_seconds)}</IonLabel>
                                            </IonChip>
                                            <IonChip className="stat-chip" color="tertiary">
                                                <IonIcon icon={speedometer} />
                                                <IonLabel>{formatPace(route.avg_pace_seconds_per_km)}</IonLabel>
                                            </IonChip>
                                            {route.elevation_gain_meters && (
                                                <IonChip className="stat-chip" color="success">
                                                    <IonIcon icon={trendingUp} />
                                                    <IonLabel>{formatElevation(route.elevation_gain_meters)}</IonLabel>
                                                </IonChip>
                                            )}
                                        </div>
                                    </IonCardContent>
                                </IonCard>
                            ))}
                        </IonList>
                    )}
                </div>

                <IonFab vertical="bottom" horizontal="end" slot="fixed">
                    <IonFabButton onClick={handleCreateRoute}>
                        <IonIcon icon={add} />
                    </IonFabButton>
                </IonFab>
            </IonContent>
        </IonPage>
    );
};

export default Routes;
