import { AppDataSource } from '../config/database';
import { User, UserRole } from '../entities/User';
import { Store } from '../entities/Store';
import { Rating } from '../entities/Rating';
import { hashPassword } from '../utils/passwordUtils';
import { AppError } from '../middlewares/errorHandler';
import { ILike, FindOptionsWhere } from 'typeorm';

export class AdminService {
    private userRepository = AppDataSource.getRepository(User);
    private storeRepository = AppDataSource.getRepository(Store);
    private ratingRepository = AppDataSource.getRepository(Rating);

    async getDashboardStats() {
        const totalUsers = await this.userRepository.count();
        const totalStores = await this.storeRepository.count();
        const totalRatings = await this.ratingRepository.count();

        return {
            totalUsers,
            totalStores,
            totalRatings,
        };
    }

    async getUsers(filters: {
        name?: string;
        email?: string;
        address?: string;
        role?: UserRole;
        sortBy?: string;
        sortOrder?: 'ASC' | 'DESC';
        page?: number;
        limit?: number;
    }) {
        const {
            name,
            email,
            address,
            role,
            sortBy = 'createdAt',
            sortOrder = 'DESC',
            page = 1,
            limit = 10,
        } = filters;

        const where: FindOptionsWhere<User> = {};

        if (name) {
            where.name = ILike(`%${name}%`);
        }
        if (email) {
            where.email = ILike(`%${email}%`);
        }
        if (address) {
            where.address = ILike(`%${address}%`);
        }
        if (role) {
            where.role = role;
        }

        const [users, total] = await this.userRepository.findAndCount({
            where,
            order: { [sortBy]: sortOrder },
            skip: (page - 1) * limit,
            take: limit,
            relations: ['store'],
        });

        return {
            users: users.map((user) => ({
                id: user.id,
                name: user.name,
                email: user.email,
                address: user.address,
                role: user.role,
                storeId: user.storeId,
                storeName: user.store?.name,
                createdAt: user.createdAt,
            })),
            pagination: {
                total,
                page,
                limit,
                totalPages: Math.ceil(total / limit),
            },
        };
    }

    async getStores(filters: {
        name?: string;
        email?: string;
        address?: string;
        sortBy?: string;
        sortOrder?: 'ASC' | 'DESC';
        page?: number;
        limit?: number;
    }) {
        const {
            name,
            email,
            address,
            sortBy = 'createdAt',
            sortOrder = 'DESC',
            page = 1,
            limit = 10,
        } = filters;

        const queryBuilder = this.storeRepository
            .createQueryBuilder('store')
            .leftJoinAndSelect('store.owner', 'owner')
            .leftJoin('store.ratings', 'rating')
            .addSelect('COALESCE(AVG(rating.rating), 0)', 'averageRating')
            .groupBy('store.id')
            .addGroupBy('owner.id');

        if (name) {
            queryBuilder.andWhere('store.name ILIKE :name', { name: `%${name}%` });
        }
        if (email) {
            queryBuilder.andWhere('store.email ILIKE :email', { email: `%${email}%` });
        }
        if (address) {
            queryBuilder.andWhere('store.address ILIKE :address', {
                address: `%${address}%`,
            });
        }

        queryBuilder.orderBy(`store.${sortBy}`, sortOrder);
        queryBuilder.skip((page - 1) * limit);
        queryBuilder.take(limit);

        const stores = await queryBuilder.getRawAndEntities();
        const total = await queryBuilder.getCount();

        return {
            stores: stores.entities.map((store, index) => ({
                id: store.id,
                name: store.name,
                email: store.email,
                address: store.address,
                ownerName: store.owner?.name,
                averageRating: parseFloat(stores.raw[index].averageRating).toFixed(2),
                createdAt: store.createdAt,
            })),
            pagination: {
                total,
                page,
                limit,
                totalPages: Math.ceil(total / limit),
            },
        };
    }

    async getUserDetail(userId: string) {
        const user = await this.userRepository.findOne({
            where: { id: userId },
            relations: ['store', 'store.ratings'],
        });

        if (!user) {
            throw new AppError('User not found', 404);
        }

        const result: any = {
            id: user.id,
            name: user.name,
            email: user.email,
            address: user.address,
            role: user.role,
            createdAt: user.createdAt,
        };

        // If user is a store owner, include store rating
        if (user.role === UserRole.STORE_OWNER && user.store) {
            const ratings = user.store.ratings || [];
            const averageRating =
                ratings.length > 0
                    ? ratings.reduce((sum, r) => sum + r.rating, 0) / ratings.length
                    : 0;

            result.store = {
                id: user.store.id,
                name: user.store.name,
                email: user.store.email,
                address: user.store.address,
                averageRating: averageRating.toFixed(2),
                totalRatings: ratings.length,
            };
        }

        return result;
    }

    async createUser(data: {
        name: string;
        email: string;
        address: string;
        password: string;
        role: UserRole;
        storeId?: string;
    }) {
        // Check if user already exists
        const existingUser = await this.userRepository.findOne({
            where: { email: data.email },
        });

        if (existingUser) {
            throw new AppError('User with this email already exists', 400);
        }

        // If storeId provided, verify store exists
        if (data.storeId) {
            const store = await this.storeRepository.findOne({
                where: { id: data.storeId },
            });

            if (!store) {
                throw new AppError('Store not found', 404);
            }
        }

        // Hash password
        const hashedPassword = await hashPassword(data.password);

        // Create user
        const user = this.userRepository.create({
            name: data.name,
            email: data.email,
            address: data.address,
            password: hashedPassword,
            role: data.role,
            storeId: data.storeId || null,
        });

        await this.userRepository.save(user);

        return {
            id: user.id,
            name: user.name,
            email: user.email,
            address: user.address,
            role: user.role,
            storeId: user.storeId,
        };
    }

    async createStore(data: {
        name: string;
        email: string;
        address: string;
        ownerName: string;
        ownerEmail: string;
        ownerAddress: string;
        ownerPassword: string;
    }) {
        // Check if store email already exists
        const existingStore = await this.storeRepository.findOne({
            where: { email: data.email },
        });

        if (existingStore) {
            throw new AppError('Store with this email already exists', 400);
        }

        // Check if owner email already exists
        const existingOwner = await this.userRepository.findOne({
            where: { email: data.ownerEmail },
        });

        if (existingOwner) {
            throw new AppError('User with this email already exists', 400);
        }

        // Create store
        const store = this.storeRepository.create({
            name: data.name,
            email: data.email,
            address: data.address,
        });

        await this.storeRepository.save(store);

        // Create owner user
        const hashedPassword = await hashPassword(data.ownerPassword);
        const owner = this.userRepository.create({
            name: data.ownerName,
            email: data.ownerEmail,
            address: data.ownerAddress,
            password: hashedPassword,
            role: UserRole.STORE_OWNER,
            storeId: store.id,
        });

        await this.userRepository.save(owner);

        return {
            store: {
                id: store.id,
                name: store.name,
                email: store.email,
                address: store.address,
            },
            owner: {
                id: owner.id,
                name: owner.name,
                email: owner.email,
                address: owner.address,
                role: owner.role,
            },
        };
    }
}
