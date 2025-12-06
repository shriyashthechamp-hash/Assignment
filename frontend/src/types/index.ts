export enum UserRole {
    ADMIN = 'ADMIN',
    STORE_OWNER = 'STORE_OWNER',
    NORMAL_USER = 'NORMAL_USER',
}

export interface User {
    id: string;
    name: string;
    email: string;
    address: string;
    role: UserRole;
    storeId?: string | null;
    storeName?: string;
    createdAt: string;
}

export interface Store {
    id: string;
    name: string;
    email?: string;
    address: string;
    ownerName?: string;
    averageRating: string | number;
    totalRatings?: number;
    userRating?: number | null;
    userRatingId?: string | null;
    createdAt?: string;
}

export interface Rating {
    id: string;
    rating: number;
    storeId: string;
    userId?: string;
    userName?: string;
    userEmail?: string;
    createdAt: string;
    updatedAt?: string;
}

export interface AuthResponse {
    success: boolean;
    message: string;
    data: {
        user: User;
        accessToken: string;
        refreshToken: string;
    };
}

export interface ApiResponse<T = any> {
    success: boolean;
    message?: string;
    data?: T;
    errors?: Array<{ field: string; message: string }>;
}

export interface PaginatedResponse<T> {
    items: T[];
    pagination: {
        total: number;
        page: number;
        limit: number;
        totalPages: number;
    };
}

export interface DashboardStats {
    totalUsers: number;
    totalStores: number;
    totalRatings: number;
}

export interface OwnerDashboard {
    store: {
        id: string;
        name: string;
        address: string;
    };
    averageRating: string;
    totalRatings: number;
    ratings: Rating[];
}

export interface TableColumn<T> {
    key: keyof T | string;
    label: string;
    sortable?: boolean;
    render?: (item: T) => React.ReactNode;
}

export interface FilterParams {
    name?: string;
    email?: string;
    address?: string;
    role?: UserRole;
    search?: string;
    sortBy?: string;
    sortOrder?: 'ASC' | 'DESC';
    page?: number;
    limit?: number;
}
