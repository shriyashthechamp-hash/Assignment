import api from './api';
import { AuthResponse, ApiResponse, User } from '../types';

export const authService = {
    signup: async (data: {
        name: string;
        email: string;
        address: string;
        password: string;
    }): Promise<AuthResponse> => {
        const response = await api.post('/auth/signup', data);
        return response.data;
    },

    login: async (email: string, password: string): Promise<AuthResponse> => {
        const response = await api.post('/auth/login', { email, password });
        return response.data;
    },

    logout: async (refreshToken: string): Promise<ApiResponse> => {
        const response = await api.post('/auth/logout', { refreshToken });
        return response.data;
    },

    updatePassword: async (
        currentPassword: string,
        newPassword: string
    ): Promise<ApiResponse> => {
        const response = await api.put('/auth/update-password', {
            currentPassword,
            newPassword,
        });
        return response.data;
    },
};
