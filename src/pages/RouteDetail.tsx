import React, { useState, useEffect } from 'react';
import {
    IonContent,
    IonHeader,
    IonPage,
    IonTitle,
    IonToolbar,
    IonBackButton,
    IonButtons,
    IonCard,
    IonCardContent,
    IonCardHeader,
    IonSpinner,
    IonIcon,
    IonChip,
    IonLabel,
    IonAvatar,
    IonText,
    IonButton,
    IonActionSheet,
    IonToast,
    IonSegment,
    IonSegmentButton
} from '@ionic/react';
import {
    footsteps,
    time,
    speedometer,
    trendingUp,
    person,
    calendar,
    location,
    download,
    share,
    map,
    analytics,
    heart,
    flash
} from 'ionicons/icons';
import { useParams, useHistory } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Route } from '../types/route';
import { formatDistance, formatDuration, formatPace, formatElevation, getRelativeTime } from '../utils/routeHelpers';
import MapboxMap from '../components/MapboxMap';
import IntervalsTable from '../components/IntervalsTable';
import RouteHeader from '../components/RouteHeader';
import RouteStats from '../components/RouteStats';
import '../styles/RouteDetail-new.css';

interface RouteParams {
    id: string;
}

const RouteDetail: React.FC = () => {
    const { id } = useParams<RouteParams>();
    const { fetchRoute, user } = useAuth();
    const history = useHistory();

    const [route, setRoute] = useState<Route | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [activeSegment, setActiveSegment] = useState<'overview' | 'map' | 'intervals'>('overview');
    const [showActionSheet, setShowActionSheet] = useState(false);
    const [showToast, setShowToast] = useState(false);
    const [toastMessage, setToastMessage] = useState('');

    useEffect(() => {
        loadRoute();
    }, [id]);

    const loadRoute = async () => {
        setLoading(true);
        setError(null);
        try {
            const fetchedRoute = await fetchRoute(id);
            if (fetchedRoute) {
                setRoute(fetchedRoute);
            } else {
                setError('Ruta no encontrada');
            }
        } catch (error) {
            console.error('Error loading route:', error);
            setError('Error al cargar la ruta');
        } finally {
            setLoading(false);
        }
    };

    const handleShare = async () => {
        if (navigator.share && route) {
            try {
                await navigator.share({
                    title: route.name,
                    text: `Mira esta ruta: ${route.name} - ${formatDistance(route.distance_meters)} en ${formatDuration(route.duration_seconds)}`,
                    url: window.location.href,
                });
            } catch (error) {
                console.log('Error sharing:', error);
                // Fallback: copiar al portapapeles
                await copyToClipboard();
            }
        } else {
            setShowActionSheet(true);
        }
    };

    const copyToClipboard = async () => {
        if (route) {
            const text = `${route.name} - ${formatDistance(route.distance_meters)} en ${formatDuration(route.duration_seconds)} - ${window.location.href}`;
            try {
                await navigator.clipboard.writeText(text);
                setToastMessage('¡Enlace copiado al portapapeles!');
                setShowToast(true);
            } catch (error) {
                console.error('Error copying to clipboard:', error);
            }
        }
    };

    const downloadGPX = () => {
        // Placeholder para descargar GPX
        setToastMessage('Función de descarga próximamente disponible');
        setShowToast(true);
    };

    if (loading) {
        return (
            <IonPage>
                <IonHeader>
                    <IonToolbar>
                        <IonButtons slot="start">
                            <IonBackButton defaultHref="/routes" />
                        </IonButtons>
                        <IonTitle>Cargando...</IonTitle>
                    </IonToolbar>
                </IonHeader>
                <IonContent>
                    <div className="loading-container">
                        <IonSpinner name="crescent" />
                        <p>Cargando ruta...</p>
                    </div>
                </IonContent>
            </IonPage>
        );
    }

    if (error || !route) {
        return (
            <IonPage>
                <IonHeader>
                    <IonToolbar>
                        <IonButtons slot="start">
                            <IonBackButton defaultHref="/routes" />
                        </IonButtons>
                        <IonTitle>Error</IonTitle>
                    </IonToolbar>
                </IonHeader>
                <IonContent>
                    <div className="error-container">
                        <IonIcon icon={location} size="large" color="medium" />
                        <h2>{error || 'Ruta no encontrada'}</h2>
                        <p>No se pudo cargar la información de esta ruta</p>
                        <IonButton fill="outline" onClick={() => history.goBack()}>
                            Volver
                        </IonButton>
                    </div>
                </IonContent>
            </IonPage>
        );
    }

    return (
        <IonPage>
            <IonHeader>
                <IonToolbar>
                    <IonButtons slot="start">
                        <IonBackButton defaultHref="/routes" />
                    </IonButtons>
                    <IonTitle>{route.name}</IonTitle>
                    <IonButtons slot="end">
                        <IonButton fill="clear" onClick={handleShare}>
                            <IonIcon icon={share} />
                        </IonButton>
                    </IonButtons>
                </IonToolbar>
            </IonHeader>
            <IonContent>
                <div className="route-detail-container">
                    {/* Header Component */}
                    <RouteHeader route={route} />

                    {/* Navigation Segment */}
                    <div className="navigation-segment">
                        <IonSegment value={activeSegment} onIonChange={e => setActiveSegment(e.detail.value as any)}>
                            <IonSegmentButton value="overview">
                                <IonIcon icon={analytics} />
                                <IonLabel>Resumen</IonLabel>
                            </IonSegmentButton>
                            <IonSegmentButton value="map">
                                <IonIcon icon={map} />
                                <IonLabel>Mapa</IonLabel>
                            </IonSegmentButton>
                            {route.intervals && (
                                <IonSegmentButton value="intervals">
                                    <IonIcon icon={flash} />
                                    <IonLabel>Intervalos</IonLabel>
                                </IonSegmentButton>
                            )}
                        </IonSegment>
                    </div>

                    {/* Content based on active segment */}
                    {activeSegment === 'overview' && (
                        <div className="overview-content">
                            <RouteStats route={route} />
                        </div>
                    )}

                    {activeSegment === 'map' && (
                        <div className="map-content">
                            <IonCard className="map-card">
                                <IonCardHeader>
                                    <IonText>
                                        <h3>Recorrido de la Ruta</h3>
                                    </IonText>
                                </IonCardHeader>
                                <IonCardContent>
                                    {route.geojson ? (
                                        <MapboxMap
                                            geojson={route.geojson}
                                            className="route-map"
                                            style={{ height: '400px' }}
                                        />
                                    ) : (
                                        <div className="map-placeholder">
                                            <IonIcon icon={location} size="large" color="medium" />
                                            <p>No hay datos de ubicación disponibles</p>
                                        </div>
                                    )}
                                </IonCardContent>
                            </IonCard>
                        </div>
                    )}

                    {activeSegment === 'intervals' && route.intervals && (
                        <div className="intervals-content">
                            <IntervalsTable
                                intervals={route.intervals}
                                totalDistance={route.distance_meters}
                                totalDuration={route.duration_seconds}
                            />
                        </div>
                    )}
                </div>

                {/* Action Sheet */}
                <IonActionSheet
                    isOpen={showActionSheet}
                    onDidDismiss={() => setShowActionSheet(false)}
                    buttons={[
                        {
                            text: 'Copiar enlace',
                            icon: share,
                            handler: copyToClipboard
                        },
                        {
                            text: 'Descargar GPX',
                            icon: download,
                            handler: downloadGPX
                        },
                        {
                            text: 'Cancelar',
                            role: 'cancel'
                        }
                    ]}
                />

                {/* Toast */}
                <IonToast
                    isOpen={showToast}
                    onDidDismiss={() => setShowToast(false)}
                    message={toastMessage}
                    duration={3000}
                    position="bottom"
                />
            </IonContent>
        </IonPage>
    );
};

export default RouteDetail;