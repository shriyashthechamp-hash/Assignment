import axios, { AxiosError, InternalAxiosRequestConfig, AxiosAdapter, AxiosResponse } from 'axios';
import { UserRole } from '../types';

// Mock Data
const MOCK_DELAY = 500;

const mockUsers = {
    admin: {
        id: '1',
        name: 'Demo Admin',
        email: 'admin@demo.com',
        role: UserRole.ADMIN,
        address: 'Admin HQ',
    },
    owner: {
        id: '2',
        name: 'Demo Owner',
        email: 'owner@demo.com',
        role: UserRole.STORE_OWNER,
        address: 'Store HQ',
    },
    user: {
        id: '3',
        name: 'Demo User',
        email: 'user@demo.com',
        role: UserRole.NORMAL_USER,
        address: 'User Home',
    },
};

const mockDashboardStats = {
    totalUsers: 150,
    totalStores: 45,
    totalRatings: 1200,
};

const mockStores = [
    {
        id: '1',
        name: 'Tech Haven',
        email: 'contact@techhaven.com',
        address: '123 Tech Street, Silicon Valley',
        averageRating: 4.8,
        userRating: 5,
    },
    {
        id: '2',
        name: 'Fresh Foods Market',
        email: 'info@freshfoods.com',
        address: '456 Market Ave, Downtown',
        averageRating: 4.2,
        userRating: 0,
    },
    {
        id: '3',
        name: 'Bookworm Corner',
        email: 'sales@bookworm.com',
        address: '789 Library Lane, Westside',
        averageRating: 4.9,
        userRating: 4,
    },
];

const mockOwnerDashboard = {
    store: {
        name: 'Tech Haven',
        address: '123 Tech Street, Silicon Valley',
    },
    averageRating: 4.8,
    totalRatings: 125,
    ratings: [
        {
            id: '1',
            rating: 5,
            userName: 'Alice Smith',
            userEmail: 'alice@example.com',
            createdAt: new Date().toISOString(),
        },
        {
            id: '2',
            rating: 4,
            userName: 'Bob Jones',
            userEmail: 'bob@example.com',
            createdAt: new Date(Date.now() - 86400000).toISOString(),
        },
    ],
};

// Custom Adapter for Mocking
const mockAdapter: AxiosAdapter = async (config) => {
    const isDemo = localStorage.getItem('demo_mode') === 'true';
    const baseURL = config.baseURL || '';
    const url = config.url || '';
    const fullUrl = url.startsWith('http') ? url : baseURL + url;

    if (!isDemo) {
        // Robust fallback using native fetch
        try {
            const response = await fetch(fullUrl, {
                method: config.method?.toUpperCase() || 'GET',
                headers: config.headers as any,
                body: config.data,
            });

            const responseData = await response.text();
            let parsedData;
            try {
                parsedData = JSON.parse(responseData);
            } catch {
                parsedData = responseData;
            }

            return {
                data: parsedData,
                status: response.status,
                statusText: response.statusText,
                headers: Object.fromEntries(response.headers.entries()),
                config,
                request: {}
            };
        } catch (error: any) {
            throw new AxiosError(error.message, 'ERR_NETWORK', config, {}, {
                status: 500,
                statusText: 'Network Error',
                headers: {},
                config,
                data: null
            });
        }
    }

    // Demo Mode Logic
    await new Promise(resolve => setTimeout(resolve, MOCK_DELAY));

    const method = config.method?.toUpperCase();
    const data = config.data ? JSON.parse(config.data) : {};

    console.log(`[Mock Adapter] ${method} ${url}`);

    const success = (data: any): AxiosResponse => ({
        data,
        status: 200,
        statusText: 'OK',
        headers: {},
        config,
        request: {}
    });

    // Auth Mocks
    if (url.includes('/auth/login')) {
        let user;
        if (data.email.includes('admin')) user = mockUsers.admin;
        else if (data.email.includes('owner')) user = mockUsers.owner;
        else user = mockUsers.user;

        return success({
            user,
            accessToken: 'mock_access_token',
            refreshToken: 'mock_refresh_token',
        });
    }

    if (url.includes('/auth/signup')) {
        return success({
            user: mockUsers.user,
            accessToken: 'mock_access_token',
            refreshToken: 'mock_refresh_token',
        });
    }

    // Admin Mocks
    if (url.includes('/admin/dashboard')) return success(mockDashboardStats);
    if (url.includes('/admin/users')) return success({ users: [mockUsers.admin, mockUsers.owner, mockUsers.user], total: 3 });
    if (url.includes('/admin/stores')) return success({ stores: mockStores, total: 3 });

    // User Mocks
    if (url.includes('/user/stores')) {
        if (url.includes('/user/stores/')) return success(mockStores[0]); // Detail
        return success({ stores: mockStores, total: 3 }); // List
    }
    if (url.includes('/user/ratings')) return success({ message: 'Rating submitted successfully' });

    // Owner Mocks
    if (url.includes('/owner/dashboard')) return success(mockOwnerDashboard);

    // Default fallback for unmatched mock routes
    console.warn(`[Mock Adapter] Unmatched route: ${url}`);
    return success({});
};

const api = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api',
    headers: {
        'Content-Type': 'application/json',
    },
    adapter: mockAdapter,
});

// Request Interceptor
api.interceptors.request.use(
    (config: InternalAxiosRequestConfig) => {
        const token = localStorage.getItem('accessToken');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

// Response Interceptor (only for token refresh in non-demo mode)
api.interceptors.response.use(
    (response) => response,
    async (error: AxiosError) => {
        const isDemo = localStorage.getItem('demo_mode') === 'true';
        if (isDemo) return Promise.reject(error);

        const originalRequest = error.config as InternalAxiosRequestConfig & { _retry?: boolean };
        if (error.response?.status === 401 && !originalRequest._retry) {
            originalRequest._retry = true;
            try {
                const refreshToken = localStorage.getItem('refreshToken');
                const response = await axios.post(`${import.meta.env.VITE_API_BASE_URL}/auth/refresh`, {
                    refreshToken,
                });
                const { accessToken } = response.data;
                localStorage.setItem('accessToken', accessToken);
                originalRequest.headers.Authorization = `Bearer ${accessToken}`;
                return api(originalRequest);
            } catch (refreshError) {
                localStorage.clear();
                window.location.href = '/login';
                return Promise.reject(refreshError);
            }
        }
        return Promise.reject(error);
    }
);

export default api;
