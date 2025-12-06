import { Router } from 'express';
import * as ownerController from '../controllers/ownerController';
import { authMiddleware } from '../middlewares/authMiddleware';
import { roleMiddleware } from '../middlewares/roleMiddleware';
import { UserRole } from '../entities/User';

const router = Router();

// All owner routes require authentication and STORE_OWNER role
router.use(authMiddleware);
router.use(roleMiddleware(UserRole.STORE_OWNER));

// Owner dashboard
router.get('/dashboard', ownerController.getDashboard);

export default router;
