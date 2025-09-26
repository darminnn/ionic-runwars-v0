import React from 'react';
import {
    IonText
} from '@ionic/react';
import { formatDistance, formatDuration, formatPace } from '../utils/routeHelpers';

interface Interval {
    interval: number;
    distance_meters: number;
    duration_seconds: number;
    elevation_gain_meters?: number;
    max_speed_kmh?: number;
    avg_heart_rate?: number;
}

interface IntervalsTableProps {
    intervals: string | Interval[];
    totalDistance: number;
    totalDuration: number;
}

const IntervalsTable: React.FC<IntervalsTableProps> = ({
    intervals,
    totalDistance,
    totalDuration
}) => {
    let parsedIntervals: Interval[] = [];

    // Helper function to calculate pace
    const calculatePace = (distanceMeters: number, durationSeconds: number): number => {
        if (distanceMeters === 0) return 0;
        const distanceKm = distanceMeters / 1000;
        return durationSeconds / distanceKm;
    };

    try {
        console.log('Raw intervals:', intervals);
        console.log('Type:', typeof intervals);

        if (typeof intervals === 'string') {
            console.log('String length:', intervals.length);
            console.log('First 50 chars:', intervals.substring(0, 50));

            if (intervals.trim() === '') {
                parsedIntervals = [];
                console.log('Empty string, set to empty array');
            } else {
                console.log('About to parse JSON...');
                let parsed = JSON.parse(intervals);
                console.log('First JSON.parse result:', parsed);
                console.log('First JSON.parse result type:', typeof parsed);

                // If the result is still a string, parse it again (double parsing)
                if (typeof parsed === 'string') {
                    console.log('Result is still a string, parsing again...');
                    parsed = JSON.parse(parsed);
                    console.log('Second JSON.parse result:', parsed);
                    console.log('Second JSON.parse result type:', typeof parsed);
                }

                console.log('Final parsed result:', parsed);
                console.log('Is Array?', Array.isArray(parsed));

                // Now check if it's an array
                if (Array.isArray(parsed)) {
                    parsedIntervals = parsed;
                    console.log('Successfully assigned array with length:', parsedIntervals.length);
                } else {
                    console.error('Final result is not an array:', parsed);
                    parsedIntervals = [];
                }
            }
        } else if (Array.isArray(intervals)) {
            console.log('Intervals is already an array');
            parsedIntervals = intervals;
        } else {
            console.error('Intervals is neither string nor array:', typeof intervals, intervals);
            parsedIntervals = [];
        }

        console.log('Final parsed intervals:', parsedIntervals);
        console.log('Final length:', parsedIntervals.length);

    } catch (error) {
        console.error('Error parsing intervals:', error);
        return (
            <div className="intervals-analysis">
                <div className="intervals-header-section">
                    <IonText>
                        <h3 className="intervals-title">Intervalos</h3>
                        <p className="intervals-subtitle">Error al cargar los datos de intervalos</p>
                    </IonText>
                </div>
            </div>
        );
    }

    if (!parsedIntervals || !Array.isArray(parsedIntervals) || parsedIntervals.length === 0) {
        return (
            <div className="intervals-analysis">
                <div className="intervals-header-section">
                    <IonText>
                        <h3 className="intervals-title">Intervalos</h3>
                        <p className="intervals-subtitle">No hay datos de intervalos disponibles</p>
                    </IonText>
                </div>
            </div>
        );
    }

    // Validate interval structure and calculate statistics
    const validIntervals = parsedIntervals.filter(interval =>
        interval &&
        typeof interval === 'object' &&
        typeof interval.distance_meters === 'number' &&
        typeof interval.duration_seconds === 'number' &&
        typeof interval.interval === 'number'
    );

    if (validIntervals.length === 0) {
        return (
            <div className="intervals-analysis">
                <div className="intervals-header-section">
                    <IonText>
                        <h3 className="intervals-title">Intervalos</h3>
                        <p className="intervals-subtitle">Los datos de intervalos no son válidos</p>
                    </IonText>
                </div>
            </div>
        );
    }

    const paces = validIntervals.map(interval =>
        calculatePace(interval.distance_meters, interval.duration_seconds)
    );

    const avgPace = paces.reduce((sum, pace) => sum + pace, 0) / paces.length;
    const fastestPace = Math.min(...paces);
    const slowestPace = Math.max(...paces); return (
        <div className="intervals-analysis">
            {/* Header with summary */}
            <div className="intervals-header-section">
                <IonText>
                    <h3 className="intervals-title">Análisis por Intervalos</h3>
                    <p className="intervals-subtitle">{validIntervals.length} segmentos • Ritmo promedio {formatPace(avgPace)}</p>
                </IonText>
            </div>

            {/* Clean intervals list */}
            <div className="intervals-list">
                {validIntervals.map((interval, index) => {
                    const intervalPace = calculatePace(interval.distance_meters, interval.duration_seconds);
                    const isFastest = intervalPace === fastestPace;
                    const isSlowest = intervalPace === slowestPace;

                    return (
                        <div key={interval.interval} className="interval-item">
                            <div className="interval-left">
                                <div className="interval-number">
                                    <span>{interval.interval}</span>
                                </div>
                                <div className="interval-details">
                                    <div className="interval-distance">
                                        {formatDistance(interval.distance_meters)}
                                    </div>
                                    <div className="interval-time">
                                        {formatDuration(interval.duration_seconds)}
                                    </div>
                                </div>
                            </div>
                            <div className="interval-right">
                                <div className={`interval-pace ${isFastest ? 'best-pace' : isSlowest ? 'slow-pace' : ''}`}>
                                    {formatPace(intervalPace)}
                                    {isFastest && <span className="pace-indicator best">⚡</span>}
                                    {isSlowest && <span className="pace-indicator slow">🐌</span>}
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Summary stats */}
            <div className="intervals-summary">
                <div className="summary-grid">
                    <div className="summary-item">
                        <span className="summary-label">Mejor tiempo</span>
                        <span className="summary-value best">{formatPace(fastestPace)}</span>
                    </div>
                    <div className="summary-item">
                        <span className="summary-label">Tiempo más lento</span>
                        <span className="summary-value slow">{formatPace(slowestPace)}</span>
                    </div>
                    <div className="summary-item">
                        <span className="summary-label">Consistencia</span>
                        <span className="summary-value">
                            {Math.abs(fastestPace - slowestPace) < 30
                                ? 'Excelente'
                                : Math.abs(fastestPace - slowestPace) < 60
                                    ? 'Buena'
                                    : 'Variable'
                            }
                        </span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default IntervalsTable;