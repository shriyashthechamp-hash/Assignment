import api from './api';
import { ApiResponse, OwnerDashboard } from '../types';

export const ownerService = {
    getDashboard: async (): Promise<ApiResponse<OwnerDashboard>> => {
        const response = await api.get('/owner/dashboard');
        return response.data;
    },
};
