import { Router } from 'express';
import * as authController from '../controllers/authController';
import { validateRequest } from '../middlewares/validateRequest';
import { authMiddleware } from '../middlewares/authMiddleware';
import {
    signupSchema,
    loginSchema,
    updatePasswordSchema,
} from '../utils/validators';

const router = Router();

// Public routes
router.post('/signup', validateRequest(signupSchema), authController.signup);
router.post('/login', validateRequest(loginSchema), authController.login);
router.post('/refresh', authController.refreshToken);
router.post('/logout', authController.logout);

// Protected routes
router.put(
    '/update-password',
    authMiddleware,
    validateRequest(updatePasswordSchema),
    authController.updatePassword
);

export default router;
