import api from './api';
import { ApiResponse, DashboardStats, User, Store, FilterParams } from '../types';

export const adminService = {
    getDashboard: async (): Promise<ApiResponse<DashboardStats>> => {
        const response = await api.get('/admin/dashboard');
        return response.data;
    },

    getUsers: async (filters: FilterParams = {}): Promise<ApiResponse<{
        users: User[];
        pagination: any;
    }>> => {
        const response = await api.get('/admin/users', { params: filters });
        return response.data;
    },

    getUserDetail: async (userId: string): Promise<ApiResponse<User>> => {
        const response = await api.get(`/admin/users/${userId}`);
        return response.data;
    },

    createUser: async (data: {
        name: string;
        email: string;
        address: string;
        password: string;
        role: string;
        storeId?: string;
    }): Promise<ApiResponse<User>> => {
        const response = await api.post('/admin/users', data);
        return response.data;
    },

    getStores: async (filters: FilterParams = {}): Promise<ApiResponse<{
        stores: Store[];
        pagination: any;
    }>> => {
        const response = await api.get('/admin/stores', { params: filters });
        return response.data;
    },

    createStore: async (data: {
        name: string;
        email: string;
        address: string;
        ownerName: string;
        ownerEmail: string;
        ownerAddress: string;
        ownerPassword: string;
    }): Promise<ApiResponse> => {
        const response = await api.post('/admin/stores', data);
        return response.data;
    },
};
