import jwt from 'jsonwebtoken';
import { UserRole } from '../entities/User';

export interface JwtPayload {
    userId: string;
    email: string;
    role: UserRole;
}

export const generateAccessToken = (payload: JwtPayload): string => {
    return jwt.sign(payload, process.env.JWT_ACCESS_SECRET!, {
        expiresIn: process.env.JWT_ACCESS_EXPIRY || '15m',
    });
};

export const generateRefreshToken = (payload: JwtPayload): string => {
    return jwt.sign(payload, process.env.JWT_REFRESH_SECRET!, {
        expiresIn: process.env.JWT_REFRESH_EXPIRY || '7d',
    });
};

export const verifyAccessToken = (token: string): JwtPayload => {
    return jwt.verify(token, process.env.JWT_ACCESS_SECRET!) as JwtPayload;
};

export const verifyRefreshToken = (token: string): JwtPayload => {
    return jwt.verify(token, process.env.JWT_REFRESH_SECRET!) as JwtPayload;
};

export const getRefreshTokenExpiry = (): Date => {
    const expiryString = process.env.JWT_REFRESH_EXPIRY || '7d';
    const days = parseInt(expiryString);
    const expiryDate = new Date();
    expiryDate.setDate(expiryDate.getDate() + (isNaN(days) ? 7 : days));
    return expiryDate;
};
