import { AppDataSource } from '../config/database';
import { Store } from '../entities/Store';
import { Rating } from '../entities/Rating';
import { AppError } from '../middlewares/errorHandler';
import { ILike } from 'typeorm';

export class UserService {
    private storeRepository = AppDataSource.getRepository(Store);
    private ratingRepository = AppDataSource.getRepository(Rating);

    async getStores(filters: {
        search?: string;
        sortBy?: string;
        sortOrder?: 'ASC' | 'DESC';
        page?: number;
        limit?: number;
    }) {
        const {
            search,
            sortBy = 'createdAt',
            sortOrder = 'DESC',
            page = 1,
            limit = 10,
        } = filters;

        const queryBuilder = this.storeRepository
            .createQueryBuilder('store')
            .leftJoin('store.ratings', 'rating')
            .addSelect('COALESCE(AVG(rating.rating), 0)', 'averageRating')
            .groupBy('store.id');

        if (search) {
            queryBuilder.andWhere(
                '(store.name ILIKE :search OR store.address ILIKE :search)',
                { search: `%${search}%` }
            );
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
                address: store.address,
                averageRating: parseFloat(stores.raw[index].averageRating).toFixed(2),
            })),
            pagination: {
                total,
                page,
                limit,
                totalPages: Math.ceil(total / limit),
            },
        };
    }

    async getStoreDetail(storeId: string, userId: string) {
        const store = await this.storeRepository.findOne({
            where: { id: storeId },
            relations: ['ratings'],
        });

        if (!store) {
            throw new AppError('Store not found', 404);
        }

        // Calculate average rating
        const ratings = store.ratings || [];
        const averageRating =
            ratings.length > 0
                ? ratings.reduce((sum, r) => sum + r.rating, 0) / ratings.length
                : 0;

        // Get user's rating for this store
        const userRating = await this.ratingRepository.findOne({
            where: { userId, storeId },
        });

        return {
            id: store.id,
            name: store.name,
            address: store.address,
            averageRating: averageRating.toFixed(2),
            totalRatings: ratings.length,
            userRating: userRating ? userRating.rating : null,
            userRatingId: userRating ? userRating.id : null,
        };
    }

    async submitRating(userId: string, storeId: string, ratingValue: number) {
        // Check if store exists
        const store = await this.storeRepository.findOne({
            where: { id: storeId },
        });

        if (!store) {
            throw new AppError('Store not found', 404);
        }

        // Check if user already rated this store
        const existingRating = await this.ratingRepository.findOne({
            where: { userId, storeId },
        });

        if (existingRating) {
            throw new AppError('You have already rated this store', 400);
        }

        // Create rating
        const rating = this.ratingRepository.create({
            userId,
            storeId,
            rating: ratingValue,
        });

        await this.ratingRepository.save(rating);

        return {
            id: rating.id,
            rating: rating.rating,
            storeId: rating.storeId,
            createdAt: rating.createdAt,
        };
    }

    async updateRating(userId: string, storeId: string, ratingValue: number) {
        // Find existing rating
        const rating = await this.ratingRepository.findOne({
            where: { userId, storeId },
        });

        if (!rating) {
            throw new AppError('Rating not found', 404);
        }

        // Update rating
        rating.rating = ratingValue;
        await this.ratingRepository.save(rating);

        return {
            id: rating.id,
            rating: rating.rating,
            storeId: rating.storeId,
            updatedAt: rating.updatedAt,
        };
    }
}
