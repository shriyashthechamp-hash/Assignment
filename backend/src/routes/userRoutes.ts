import { Router } from 'express';
import * as userController from '../controllers/userController';
import { authMiddleware } from '../middlewares/authMiddleware';
import { roleMiddleware } from '../middlewares/roleMiddleware';
import { validateRequest } from '../middlewares/validateRequest';
import { UserRole } from '../entities/User';
import { submitRatingSchema } from '../utils/validators';

const router = Router();

// All user routes require authentication and NORMAL_USER role
router.use(authMiddleware);
router.use(roleMiddleware(UserRole.NORMAL_USER));

// Store browsing
router.get('/stores', userController.getStores);
router.get('/stores/:storeId', userController.getStoreDetail);

// Rating management
router.post(
    '/ratings',
    validateRequest(submitRatingSchema),
    userController.submitRating
);
router.put(
    '/ratings',
    validateRequest(submitRatingSchema),
    userController.updateRating
);

export default router;
