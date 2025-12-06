import { Request, Response, NextFunction } from 'express';
import { OwnerService } from '../services/ownerService';

const ownerService = new OwnerService();

export const getDashboard = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const userId = req.user!.userId;
        const result = await ownerService.getDashboard(userId);
        res.status(200).json({
            success: true,
            data: result,
        });
    } catch (error) {
        next(error);
    }
};
