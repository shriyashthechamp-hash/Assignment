import { z } from 'zod';
import { UserRole } from '../entities/User';

// Password: 8-16 chars, at least 1 uppercase, 1 special character
const passwordRegex = /^(?=.*[A-Z])(?=.*[!@#$%^&*(),.?":{}|<>]).{8,16}$/;

// Name: 20-60 chars
export const nameSchema = z
    .string()
    .min(20, 'Name must be at least 20 characters')
    .max(60, 'Name must not exceed 60 characters');

// Address: max 400 chars
export const addressSchema = z
    .string()
    .max(400, 'Address must not exceed 400 characters');

// Password validation
export const passwordSchema = z
    .string()
    .min(8, 'Password must be at least 8 characters')
    .max(16, 'Password must not exceed 16 characters')
    .regex(
        passwordRegex,
        'Password must contain at least 1 uppercase letter and 1 special character'
    );

// Email validation
export const emailSchema = z.string().email('Invalid email format');

// Rating: 1-5
export const ratingSchema = z
    .number()
    .int('Rating must be an integer')
    .min(1, 'Rating must be at least 1')
    .max(5, 'Rating must not exceed 5');

// Signup validation
export const signupSchema = z.object({
    name: nameSchema,
    email: emailSchema,
    address: addressSchema,
    password: passwordSchema,
});

// Login validation
export const loginSchema = z.object({
    email: emailSchema,
    password: z.string().min(1, 'Password is required'),
});

// Update password validation
export const updatePasswordSchema = z.object({
    currentPassword: z.string().min(1, 'Current password is required'),
    newPassword: passwordSchema,
});

// Create user validation (Admin)
export const createUserSchema = z.object({
    name: nameSchema,
    email: emailSchema,
    address: addressSchema,
    password: passwordSchema,
    role: z.nativeEnum(UserRole),
    storeId: z.string().uuid().optional().nullable(),
});

// Create store validation (Admin)
export const createStoreSchema = z.object({
    name: z.string().min(1, 'Store name is required').max(100),
    email: emailSchema,
    address: addressSchema,
    ownerName: nameSchema,
    ownerEmail: emailSchema,
    ownerAddress: addressSchema,
    ownerPassword: passwordSchema,
});

// Submit/Update rating validation
export const submitRatingSchema = z.object({
    storeId: z.string().uuid('Invalid store ID'),
    rating: ratingSchema,
});

// Query params validation
export const filterSchema = z.object({
    name: z.string().optional(),
    email: z.string().optional(),
    address: z.string().optional(),
    role: z.nativeEnum(UserRole).optional(),
    search: z.string().optional(),
    sortBy: z.string().optional(),
    sortOrder: z.enum(['ASC', 'DESC']).optional(),
    page: z.string().optional(),
    limit: z.string().optional(),
});
