import { Request, Response, NextFunction } from 'express';
import { AdminService } from '../services/adminService';

const adminService = new AdminService();

export const getDashboard = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const stats = await adminService.getDashboardStats();
        res.status(200).json({
            success: true,
            data: stats,
        });
    } catch (error) {
        next(error);
    }
};

export const getUsers = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const filters = {
            name: req.query.name as string,
            email: req.query.email as string,
            address: req.query.address as string,
            role: req.query.role as any,
            sortBy: req.query.sortBy as string,
            sortOrder: req.query.sortOrder as 'ASC' | 'DESC',
            page: req.query.page ? parseInt(req.query.page as string) : undefined,
            limit: req.query.limit ? parseInt(req.query.limit as string) : undefined,
        };

        const result = await adminService.getUsers(filters);
        res.status(200).json({
            success: true,
            data: result,
        });
    } catch (error) {
        next(error);
    }
};

export const getStores = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const filters = {
            name: req.query.name as string,
            email: req.query.email as string,
            address: req.query.address as string,
            sortBy: req.query.sortBy as string,
            sortOrder: req.query.sortOrder as 'ASC' | 'DESC',
            page: req.query.page ? parseInt(req.query.page as string) : undefined,
            limit: req.query.limit ? parseInt(req.query.limit as string) : undefined,
        };

        const result = await adminService.getStores(filters);
        res.status(200).json({
            success: true,
            data: result,
        });
    } catch (error) {
        next(error);
    }
};

export const getUserDetail = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const { userId } = req.params;
        const result = await adminService.getUserDetail(userId);
        res.status(200).json({
            success: true,
            data: result,
        });
    } catch (error) {
        next(error);
    }
};

export const createUser = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const result = await adminService.createUser(req.body);
        res.status(201).json({
            success: true,
            message: 'User created successfully',
            data: result,
        });
    } catch (error) {
        next(error);
    }
};

export const createStore = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const result = await adminService.createStore(req.body);
        res.status(201).json({
            success: true,
            message: 'Store created successfully',
            data: result,
        });
    } catch (error) {
        next(error);
    }
};
