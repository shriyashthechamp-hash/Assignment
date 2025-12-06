import { Request, Response, NextFunction } from 'express';
import { UserService } from '../services/userService';

const userService = new UserService();

export const getStores = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const filters = {
            search: req.query.search as string,
            sortBy: req.query.sortBy as string,
            sortOrder: req.query.sortOrder as 'ASC' | 'DESC',
            page: req.query.page ? parseInt(req.query.page as string) : undefined,
            limit: req.query.limit ? parseInt(req.query.limit as string) : undefined,
        };

        const result = await userService.getStores(filters);
        res.status(200).json({
            success: true,
            data: result,
        });
    } catch (error) {
        next(error);
    }
};

export const getStoreDetail = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const { storeId } = req.params;
        const userId = req.user!.userId;
        const result = await userService.getStoreDetail(storeId, userId);
        res.status(200).json({
            success: true,
            data: result,
        });
    } catch (error) {
        next(error);
    }
};

export const submitRating = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const { storeId, rating } = req.body;
        const userId = req.user!.userId;
        const result = await userService.submitRating(userId, storeId, rating);
        res.status(201).json({
            success: true,
            message: 'Rating submitted successfully',
            data: result,
        });
    } catch (error) {
        next(error);
    }
};

export const updateRating = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const { storeId, rating } = req.body;
        const userId = req.user!.userId;
        const result = await userService.updateRating(userId, storeId, rating);
        res.status(200).json({
            success: true,
            message: 'Rating updated successfully',
            data: result,
        });
    } catch (error) {
        next(error);
    }
};
