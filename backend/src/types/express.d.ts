import { Request } from 'express';
import { UserRole } from '../entities/User';

declare global {
    namespace Express {
        interface Request {
            user?: {
                userId: string;
                email: string;
                role: UserRole;
            };
        }
    }
}
