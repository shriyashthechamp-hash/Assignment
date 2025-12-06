import 'reflect-metadata';
import { AppDataSource } from '../src/config/database';
import { User, UserRole } from '../src/entities/User';
import { Store } from '../src/entities/Store';
import { Rating } from '../src/entities/Rating';
import { hashPassword } from '../src/utils/passwordUtils';

const seed = async () => {
    try {
        // Initialize database
        await AppDataSource.initialize();
        console.log('✅ Database connected');

        const userRepository = AppDataSource.getRepository(User);
        const storeRepository = AppDataSource.getRepository(Store);
        const ratingRepository = AppDataSource.getRepository(Rating);

        // Clear existing data
        await ratingRepository.delete({});
        await userRepository.delete({});
        await storeRepository.delete({});
        console.log('🗑️  Cleared existing data');

        // Create admin user
        const adminPassword = await hashPassword('Admin@123');
        const admin = userRepository.create({
            name: 'System Administrator Account',
            email: 'admin@example.com',
            address: '123 Admin Street, Tech City, TC 12345',
            password: adminPassword,
            role: UserRole.ADMIN,
        });
        await userRepository.save(admin);
        console.log('👤 Created admin user');

        // Create stores with owners
        const storesData = [
            {
                store: {
                    name: 'Tech Haven Electronics',
                    email: 'contact@techhaven.com',
                    address: '456 Innovation Drive, Silicon Valley, CA 94025',
                },
                owner: {
                    name: 'Robert Johnson Electronics Store Owner',
                    email: 'robert@techhaven.com',
                    address: '789 Tech Boulevard, Silicon Valley, CA 94025',
                    password: 'Owner@123',
                },
            },
            {
                store: {
                    name: 'Green Leaf Organic Market',
                    email: 'info@greenleaf.com',
                    address: '321 Organic Lane, Portland, OR 97201',
                },
                owner: {
                    name: 'Sarah Williams Organic Market Manager',
                    email: 'sarah@greenleaf.com',
                    address: '654 Nature Street, Portland, OR 97201',
                    password: 'Owner@123',
                },
            },
            {
                store: {
                    name: 'Fashion Forward Boutique',
                    email: 'hello@fashionforward.com',
                    address: '987 Style Avenue, New York, NY 10001',
                },
                owner: {
                    name: 'Michael Chen Fashion Boutique Director',
                    email: 'michael@fashionforward.com',
                    address: '147 Fashion District, New York, NY 10001',
                    password: 'Owner@123',
                },
            },
            {
                store: {
                    name: 'Book Lovers Paradise Library',
                    email: 'books@loversparadise.com',
                    address: '258 Reading Road, Boston, MA 02101',
                },
                owner: {
                    name: 'Emily Davis Book Store Owner and Manager',
                    email: 'emily@loversparadise.com',
                    address: '369 Literary Lane, Boston, MA 02101',
                    password: 'Owner@123',
                },
            },
            {
                store: {
                    name: 'Fitness First Gym and Wellness',
                    email: 'support@fitnessfirst.com',
                    address: '741 Health Street, Los Angeles, CA 90001',
                },
                owner: {
                    name: 'David Martinez Fitness Center Director',
                    email: 'david@fitnessfirst.com',
                    address: '852 Wellness Way, Los Angeles, CA 90001',
                    password: 'Owner@123',
                },
            },
        ];

        const stores: Store[] = [];
        const owners: User[] = [];

        for (const data of storesData) {
            const store = storeRepository.create(data.store);
            await storeRepository.save(store);
            stores.push(store);

            const ownerPassword = await hashPassword(data.owner.password);
            const owner = userRepository.create({
                ...data.owner,
                password: ownerPassword,
                role: UserRole.STORE_OWNER,
                storeId: store.id,
            });
            await userRepository.save(owner);
            owners.push(owner);
        }
        console.log('🏪 Created 5 stores with owners');

        // Create normal users
        const normalUsersData = [
            {
                name: 'Jennifer Anderson Regular Customer Account',
                email: 'jennifer@example.com',
                address: '123 Customer Street, Seattle, WA 98101',
                password: 'User@123',
            },
            {
                name: 'Christopher Taylor Shopping Enthusiast User',
                email: 'christopher@example.com',
                address: '456 Buyer Avenue, Chicago, IL 60601',
                password: 'User@123',
            },
            {
                name: 'Amanda Martinez Frequent Shopper Member',
                email: 'amanda@example.com',
                address: '789 Consumer Road, Miami, FL 33101',
                password: 'User@123',
            },
            {
                name: 'Daniel Thompson Regular Store Visitor',
                email: 'daniel@example.com',
                address: '321 Patron Lane, Denver, CO 80201',
                password: 'User@123',
            },
            {
                name: 'Jessica White Premium Customer Account',
                email: 'jessica@example.com',
                address: '654 Client Boulevard, Austin, TX 73301',
                password: 'User@123',
            },
        ];

        const normalUsers: User[] = [];
        for (const userData of normalUsersData) {
            const password = await hashPassword(userData.password);
            const user = userRepository.create({
                ...userData,
                password,
                role: UserRole.NORMAL_USER,
            });
            await userRepository.save(user);
            normalUsers.push(user);
        }
        console.log('👥 Created 5 normal users');

        // Create ratings
        const ratingsData = [
            { userId: normalUsers[0].id, storeId: stores[0].id, rating: 5 },
            { userId: normalUsers[0].id, storeId: stores[1].id, rating: 4 },
            { userId: normalUsers[1].id, storeId: stores[0].id, rating: 4 },
            { userId: normalUsers[1].id, storeId: stores[2].id, rating: 5 },
            { userId: normalUsers[1].id, storeId: stores[3].id, rating: 3 },
            { userId: normalUsers[2].id, storeId: stores[1].id, rating: 5 },
            { userId: normalUsers[2].id, storeId: stores[2].id, rating: 4 },
            { userId: normalUsers[2].id, storeId: stores[4].id, rating: 5 },
            { userId: normalUsers[3].id, storeId: stores[0].id, rating: 3 },
            { userId: normalUsers[3].id, storeId: stores[3].id, rating: 4 },
            { userId: normalUsers[3].id, storeId: stores[4].id, rating: 4 },
            { userId: normalUsers[4].id, storeId: stores[1].id, rating: 5 },
            { userId: normalUsers[4].id, storeId: stores[2].id, rating: 3 },
            { userId: normalUsers[4].id, storeId: stores[3].id, rating: 5 },
            { userId: normalUsers[4].id, storeId: stores[4].id, rating: 4 },
        ];

        for (const ratingData of ratingsData) {
            const rating = ratingRepository.create(ratingData);
            await ratingRepository.save(rating);
        }
        console.log('⭐ Created 15 ratings');

        console.log('\n✅ Seed completed successfully!');
        console.log('\n📝 Login Credentials:');
        console.log('Admin: admin@example.com / Admin@123');
        console.log('Store Owner: robert@techhaven.com / Owner@123');
        console.log('Normal User: jennifer@example.com / User@123');

        await AppDataSource.destroy();
        process.exit(0);
    } catch (error) {
        console.error('❌ Seed failed:', error);
        process.exit(1);
    }
};

seed();
