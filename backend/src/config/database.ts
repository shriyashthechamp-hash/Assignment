import { DataSource } from 'typeorm';
import dotenv from 'dotenv';
import { User } from '../entities/User';
import { Store } from '../entities/Store';
import { Rating } from '../entities/Rating';
import { RefreshToken } from '../entities/RefreshToken';

dotenv.config();

export const AppDataSource = new DataSource({
    type: 'postgres',
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT || '5432'),
    username: process.env.DB_USERNAME || 'postgres',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_DATABASE || 'store_rating_db',
    synchronize: process.env.NODE_ENV === 'development', // Auto-sync in dev, use migrations in prod
    logging: process.env.NODE_ENV === 'development',
    entities: [User, Store, Rating, RefreshToken],
    migrations: ['src/migrations/**/*.ts'],
    subscribers: [],
});
