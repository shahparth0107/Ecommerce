import { Response } from 'express';
import { RemoveFromCart } from '../../../application/use-cases/RemoveFromCart';
import { AuthRequest } from '../../../infrastructure/web/middleware/AuthMiddleware';

export class RemoveFromCartController {
    constructor(private readonly removeFromCart: RemoveFromCart) { }

    async handle(req: AuthRequest, res: Response): Promise<void> {
        try {
            if (!req.user) throw new Error('User not authenticated');
            const userId = req.user.userId;
            const { productId } = req.body;
            const cart = await this.removeFromCart.execute(userId, productId);
            res.status(200).json(cart);
        } catch (error: any) {
            res.status(400).json({ error: error.message });
        }
    }
}
