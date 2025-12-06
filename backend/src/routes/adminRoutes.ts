import { Router } from 'express';
import * as adminController from '../controllers/adminController';
import { authMiddleware } from '../middlewares/authMiddleware';
import { roleMiddleware } from '../middlewares/roleMiddleware';
import { validateRequest } from '../middlewares/validateRequest';
import { UserRole } from '../entities/User';
import { createUserSchema, createStoreSchema } from '../utils/validators';

const router = Router();

// All admin routes require authentication and ADMIN role
router.use(authMiddleware);
router.use(roleMiddleware(UserRole.ADMIN));

// Dashboard
router.get('/dashboard', adminController.getDashboard);

// User management
router.get('/users', adminController.getUsers);
router.get('/users/:userId', adminController.getUserDetail);
router.post(
    '/users',
    validateRequest(createUserSchema),
    adminController.createUser
);

// Store management
router.get('/stores', adminController.getStores);
router.post(
    '/stores',
    validateRequest(createStoreSchema),
    adminController.createStore
);

export default router;
