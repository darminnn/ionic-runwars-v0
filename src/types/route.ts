export interface Route {
    id: string;
    user_id: string;
    name: string;
    distance_meters: number;
    duration_seconds: number;
    avg_pace_seconds_per_km: number;
    intervals?: string;
    elevation_gain_meters?: number;
    geojson: string;
    photo_url?: string;
    created_at: string;
    updated_at: string;
    first_name: string;
    last_name: string;
    username: string;
    avatar_url?: string;
}

export interface RouteFilters {
    user_id?: string;
    q?: string;
}