import api from './api';
import { ApiResponse, Store, FilterParams } from '../types';

export const userService = {
    getStores: async (filters: FilterParams = {}): Promise<ApiResponse<{
        stores: Store[];
        pagination: any;
    }>> => {
        const response = await api.get('/user/stores', { params: filters });
        return response.data;
    },

    getStoreDetail: async (storeId: string): Promise<ApiResponse<Store>> => {
        const response = await api.get(`/user/stores/${storeId}`);
        return response.data;
    },

    submitRating: async (
        storeId: string,
        rating: number
    ): Promise<ApiResponse> => {
        const response = await api.post('/user/ratings', { storeId, rating });
        return response.data;
    },

    updateRating: async (
        storeId: string,
        rating: number
    ): Promise<ApiResponse> => {
        const response = await api.put('/user/ratings', { storeId, rating });
        return response.data;
    },
};
