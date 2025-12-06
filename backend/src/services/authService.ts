import { AppDataSource } from '../config/database';
import { User, UserRole } from '../entities/User';
import { RefreshToken } from '../entities/RefreshToken';
import { hashPassword, comparePassword } from '../utils/passwordUtils';
import {
    generateAccessToken,
    generateRefreshToken,
    verifyRefreshToken,
    getRefreshTokenExpiry,
} from '../utils/jwtUtils';
import { AppError } from '../middlewares/errorHandler';

export class AuthService {
    private userRepository = AppDataSource.getRepository(User);
    private refreshTokenRepository = AppDataSource.getRepository(RefreshToken);

    async signup(data: {
        name: string;
        email: string;
        address: string;
        password: string;
    }) {
        // Check if user already exists
        const existingUser = await this.userRepository.findOne({
            where: { email: data.email },
        });

        if (existingUser) {
            throw new AppError('User with this email already exists', 400);
        }

        // Hash password
        const hashedPassword = await hashPassword(data.password);

        // Create user
        const user = this.userRepository.create({
            name: data.name,
            email: data.email,
            address: data.address,
            password: hashedPassword,
            role: UserRole.NORMAL_USER,
        });

        await this.userRepository.save(user);

        // Generate tokens
        const accessToken = generateAccessToken({
            userId: user.id,
            email: user.email,
            role: user.role,
        });

        const refreshToken = generateRefreshToken({
            userId: user.id,
            email: user.email,
            role: user.role,
        });

        // Save refresh token
        await this.saveRefreshToken(user.id, refreshToken);

        return {
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                address: user.address,
                role: user.role,
            },
            accessToken,
            refreshToken,
        };
    }

    async login(email: string, password: string) {
        // Find user
        const user = await this.userRepository.findOne({
            where: { email },
            relations: ['store'],
        });

        if (!user) {
            throw new AppError('Invalid email or password', 401);
        }

        // Verify password
        const isPasswordValid = await comparePassword(password, user.password);

        if (!isPasswordValid) {
            throw new AppError('Invalid email or password', 401);
        }

        // Generate tokens
        const accessToken = generateAccessToken({
            userId: user.id,
            email: user.email,
            role: user.role,
        });

        const refreshToken = generateRefreshToken({
            userId: user.id,
            email: user.email,
            role: user.role,
        });

        // Save refresh token
        await this.saveRefreshToken(user.id, refreshToken);

        return {
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                address: user.address,
                role: user.role,
                storeId: user.storeId,
            },
            accessToken,
            refreshToken,
        };
    }

    async refreshAccessToken(refreshToken: string) {
        try {
            // Verify refresh token
            const decoded = verifyRefreshToken(refreshToken);

            // Check if refresh token exists in database
            const tokenRecord = await this.refreshTokenRepository.findOne({
                where: { token: refreshToken },
                relations: ['user'],
            });

            if (!tokenRecord) {
                throw new AppError('Invalid refresh token', 401);
            }

            // Check if token is expired
            if (new Date() > tokenRecord.expiresAt) {
                await this.refreshTokenRepository.remove(tokenRecord);
                throw new AppError('Refresh token expired', 401);
            }

            // Generate new access token
            const accessToken = generateAccessToken({
                userId: decoded.userId,
                email: decoded.email,
                role: decoded.role,
            });

            return { accessToken };
        } catch (error) {
            if (error instanceof AppError) {
                throw error;
            }
            throw new AppError('Invalid refresh token', 401);
        }
    }

    async logout(refreshToken: string) {
        const tokenRecord = await this.refreshTokenRepository.findOne({
            where: { token: refreshToken },
        });

        if (tokenRecord) {
            await this.refreshTokenRepository.remove(tokenRecord);
        }

        return { message: 'Logged out successfully' };
    }

    async updatePassword(
        userId: string,
        currentPassword: string,
        newPassword: string
    ) {
        const user = await this.userRepository.findOne({
            where: { id: userId },
        });

        if (!user) {
            throw new AppError('User not found', 404);
        }

        // Verify current password
        const isPasswordValid = await comparePassword(currentPassword, user.password);

        if (!isPasswordValid) {
            throw new AppError('Current password is incorrect', 400);
        }

        // Hash new password
        const hashedPassword = await hashPassword(newPassword);

        // Update password
        user.password = hashedPassword;
        await this.userRepository.save(user);

        // Invalidate all refresh tokens
        await this.refreshTokenRepository.delete({ userId });

        return { message: 'Password updated successfully' };
    }

    private async saveRefreshToken(userId: string, token: string) {
        const refreshToken = this.refreshTokenRepository.create({
            token,
            userId,
            expiresAt: getRefreshTokenExpiry(),
        });

        await this.refreshTokenRepository.save(refreshToken);
    }
}
