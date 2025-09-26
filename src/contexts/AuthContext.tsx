import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Route, RouteFilters } from '../types/route';

interface User {
    id: string;
    first_name: string;
    last_name: string;
    username: string;
    email: string;
    country: string;
    photo_url?: string;
}

interface AuthResult {
    success: boolean;
    message?: string;
}

interface UpdateUserData {
    first_name?: string;
    last_name?: string;
    country?: string;
    password?: string;
    photo_url?: string;
}

interface AuthContextType {
    user: User | null;
    accessToken: string | null;
    refreshToken: string | null;
    isLoading: boolean;
    login: (email: string, password: string) => Promise<AuthResult>;
    signup: (userData: SignupData) => Promise<AuthResult>;
    logout: () => void;
    isAuthenticated: boolean;
    fetchCurrentUser: () => Promise<void>;
    updateUser: (userData: UpdateUserData) => Promise<AuthResult>;
    fetchRoutes: (filters?: RouteFilters) => Promise<Route[]>;
    fetchRoute: (id: string) => Promise<Route | null>;
}

interface SignupData {
    first_name: string;
    last_name: string;
    username: string;
    email: string;
    country: string;
    password: string;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};

interface AuthProviderProps {
    children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
    const [user, setUser] = useState<User | null>(null);
    const [accessToken, setAccessToken] = useState<string | null>(null);
    const [refreshToken, setRefreshToken] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const initializeAuth = async () => {
            // Verificar si hay tokens guardados al iniciar la app
            const savedAccessToken = localStorage.getItem('accessToken');
            const savedRefreshToken = localStorage.getItem('refreshToken');
            const savedUser = localStorage.getItem('user');

            if (savedAccessToken) {
                setAccessToken(savedAccessToken);

                if (savedRefreshToken) {
                    setRefreshToken(savedRefreshToken);
                }

                // Si hay usuario guardado, usar esos datos
                if (savedUser) {
                    try {
                        setUser(JSON.parse(savedUser));
                    } catch (error) {
                        console.error('Error parsing saved user:', error);
                        localStorage.removeItem('user');
                    }
                }

                // Intentar obtener datos frescos del usuario desde la API
                try {
                    await fetchUserInfo(savedAccessToken);
                } catch (error) {
                    console.error('Error al obtener datos frescos del usuario:', error);
                }
            }

            setIsLoading(false);
        };

        initializeAuth();
    }, []);

    const login = async (email: string, password: string): Promise<AuthResult> => {
        try {
            const response = await fetch('https://run-test-rho.vercel.app/api/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ email, password }),
            });

            const data = await response.json();

            if (response.ok && data.statusCode === 200) {
                setAccessToken(data.accessToken);
                setRefreshToken(data.refreshToken);

                // Guardar tokens en localStorage
                localStorage.setItem('accessToken', data.accessToken);
                localStorage.setItem('refreshToken', data.refreshToken);

                // Obtener información del usuario
                await fetchUserInfo(data.accessToken);

                return { success: true };
            } else {
                console.error('Login failed:', data.message);
                return { success: false, message: data.message || 'Error en el login' };
            }
        } catch (error) {
            console.error('Login error:', error);
            return { success: false, message: 'Error de conexión. Inténtalo de nuevo.' };
        }
    };

    const signup = async (userData: SignupData): Promise<AuthResult> => {
        try {
            const response = await fetch('https://run-test-rho.vercel.app/api/signup', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(userData),
            });

            const data = await response.json();
            console.log('Signup response:', { status: response.status, ok: response.ok, data });

            if (response.ok && (data.statusCode === 200 || data.statusCode === 201)) {
                // El signup devuelve un token, lo usamos para autenticar automáticamente
                setAccessToken(data.token);
                localStorage.setItem('accessToken', data.token);

                // Obtener información del usuario
                await fetchUserInfo(data.token);

                return { success: true };
            } else {
                console.error('Signup failed:', data.message);
                return { success: false, message: data.message || 'Error en el registro' };
            }
        } catch (error) {
            console.error('Signup error:', error);
            return { success: false, message: 'Error de conexión. Inténtalo de nuevo.' };
        }
    };

    const fetchUserInfo = async (token: string) => {
        try {
            // Decodificar el JWT para obtener el user ID
            const tokenParts = token.split('.');
            if (tokenParts.length !== 3) {
                console.error('Token JWT inválido');
                return;
            }

            const payload = JSON.parse(atob(tokenParts[1]));
            console.log('Token payload:', payload);

            // Intentar diferentes campos comunes para el ID del usuario
            const userId = payload.id || payload.userId || payload.user_id || payload.sub || payload.uid;

            if (!userId) {
                console.error('No se encontró ID de usuario en el token:', payload);
                return;
            }

            console.log('Obteniendo usuario con ID:', userId);

            const response = await fetch(`https://run-test-rho.vercel.app/api/users/${userId}`, {
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json',
                },
            });

            console.log('Response status:', response.status);

            if (response.ok) {
                const apiResponse = await response.json();
                console.log('User data received:', apiResponse);

                // Verificar si la respuesta tiene la estructura esperada de tu API
                if (apiResponse.statusCode === 200 && apiResponse.data && Array.isArray(apiResponse.data) && apiResponse.data.length > 0) {
                    const userData = apiResponse.data[0]; // El usuario está en el primer elemento del array
                    console.log('Setting user data:', userData);
                    setUser(userData);
                    localStorage.setItem('user', JSON.stringify(userData));
                } else if (apiResponse.id) {
                    // Si la respuesta es directamente el objeto del usuario
                    console.log('Setting user data (direct):', apiResponse);
                    setUser(apiResponse);
                    localStorage.setItem('user', JSON.stringify(apiResponse));
                } else {
                    console.error('Formato de respuesta de usuario no reconocido:', apiResponse);
                }
            } else {
                const errorData = await response.json().catch(() => ({}));
                console.error('Error al obtener datos del usuario:', {
                    status: response.status,
                    statusText: response.statusText,
                    error: errorData
                });
            }
        } catch (error) {
            console.error('Error al procesar el token o obtener usuario:', error);
        }
    };

    const fetchCurrentUser = async () => {
        if (!accessToken) return;
        await fetchUserInfo(accessToken);
    };

    const updateUser = async (userData: UpdateUserData): Promise<AuthResult> => {
        if (!accessToken || !user) {
            return { success: false, message: 'No hay usuario autenticado' };
        }

        try {
            const response = await fetch(`https://run-test-rho.vercel.app/api/users/${user.id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${accessToken}`,
                },
                body: JSON.stringify(userData),
            });

            const data = await response.json();

            if (response.ok && data.statusCode === 200) {
                // Actualizar los datos del usuario localmente
                await fetchCurrentUser();
                return { success: true, message: data.message };
            } else {
                return { success: false, message: data.message || 'Error al actualizar usuario' };
            }
        } catch (error) {
            console.error('Update user error:', error);
            return { success: false, message: 'Error de conexión. Inténtalo de nuevo.' };
        }
    };

    const fetchRoutes = async (filters?: RouteFilters): Promise<Route[]> => {
        if (!accessToken) {
            console.error('No access token available');
            return [];
        }

        try {
            const params = new URLSearchParams();
            if (filters?.user_id) params.append('user_id', filters.user_id);
            if (filters?.q) params.append('q', filters.q);

            const url = `https://run-test-rho.vercel.app/api/routes${params.toString() ? `?${params.toString()}` : ''}`;

            const response = await fetch(url, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${accessToken}`,
                },
            });

            if (response.ok) {
                const routes = await response.json();
                return routes || [];
            } else {
                console.error('Failed to fetch routes:', response.status);
                return [];
            }
        } catch (error) {
            console.error('Fetch routes error:', error);
            return [];
        }
    };

    const fetchRoute = async (id: string): Promise<Route | null> => {
        if (!accessToken) {
            console.error('No access token available');
            return null;
        }

        try {
            const response = await fetch(`https://run-test-rho.vercel.app/api/routes/${id}`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${accessToken}`,
                },
            });

            if (response.ok) {
                const route = await response.json();
                return route;
            } else {
                console.error('Failed to fetch route:', response.status);
                return null;
            }
        } catch (error) {
            console.error('Fetch route error:', error);
            return null;
        }
    };

    const logout = () => {
        setUser(null);
        setAccessToken(null);
        setRefreshToken(null);
        localStorage.removeItem('accessToken');
        localStorage.removeItem('refreshToken');
        localStorage.removeItem('user');
    };

    const isAuthenticated = !!accessToken && !!user;

    const value: AuthContextType = {
        user,
        accessToken,
        refreshToken,
        isLoading,
        login,
        signup,
        logout,
        isAuthenticated,
        fetchCurrentUser,
        updateUser,
        fetchRoutes,
        fetchRoute,
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};