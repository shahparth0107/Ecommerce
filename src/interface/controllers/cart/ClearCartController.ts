import { Response } from 'express';
import { ClearCart } from '../../../application/use-cases/ClearCart';
import { AuthRequest } from '../../../infrastructure/web/middleware/AuthMiddleware';

export class ClearCartController {
    constructor(private readonly clearCart: ClearCart) { }

    async handle(req: AuthRequest, res: Response): Promise<void> {
        try {
            if (!req.user) throw new Error('User not authenticated');
            const userId = req.user.userId;
            await this.clearCart.execute(userId);
            res.status(204).send();
        } catch (error: any) {
            res.status(400).json({ error: error.message });
        }
    }
}
