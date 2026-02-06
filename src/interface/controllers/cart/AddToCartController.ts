import { Response } from 'express';
import { AddToCart } from '../../../application/use-cases/AddToCart';
import { AuthRequest } from '../../../infrastructure/web/middleware/AuthMiddleware';

export class AddToCartController {
    constructor(private readonly addToCart: AddToCart) { }

    async handle(req: AuthRequest, res: Response): Promise<void> {
        try {
            if (!req.user) throw new Error('User not authenticated');
            const userId = req.user.userId;
            const { productId, quantity } = req.body;
            const cart = await this.addToCart.execute(userId, productId, quantity);
            res.status(200).json(cart);
        } catch (error: any) {
            res.status(400).json({ error: error.message });
        }
    }
}
