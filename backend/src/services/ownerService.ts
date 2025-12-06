import { AppDataSource } from '../config/database';
import { User, UserRole } from '../entities/User';
import { Store } from '../entities/Store';
import { Rating } from '../entities/Rating';
import { AppError } from '../middlewares/errorHandler';

export class OwnerService {
    private userRepository = AppDataSource.getRepository(User);
    private storeRepository = AppDataSource.getRepository(Store);
    private ratingRepository = AppDataSource.getRepository(Rating);

    async getDashboard(userId: string) {
        // Get owner's store
        const owner = await this.userRepository.findOne({
            where: { id: userId, role: UserRole.STORE_OWNER },
            relations: ['store'],
        });

        if (!owner || !owner.store) {
            throw new AppError('Store not found for this owner', 404);
        }

        const storeId = owner.store.id;

        // Get all ratings for the store
        const ratings = await this.ratingRepository.find({
            where: { storeId },
            relations: ['user'],
            order: { createdAt: 'DESC' },
        });

        // Calculate average rating
        const averageRating =
            ratings.length > 0
                ? ratings.reduce((sum, r) => sum + r.rating, 0) / ratings.length
                : 0;

        return {
            store: {
                id: owner.store.id,
                name: owner.store.name,
                address: owner.store.address,
            },
            averageRating: averageRating.toFixed(2),
            totalRatings: ratings.length,
            ratings: ratings.map((r) => ({
                id: r.id,
                rating: r.rating,
                userName: r.user.name,
                userEmail: r.user.email,
                createdAt: r.createdAt,
            })),
        };
    }
}
