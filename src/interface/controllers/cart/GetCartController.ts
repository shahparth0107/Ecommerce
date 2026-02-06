import { Response } from 'express';
import { GetCart } from '../../../application/use-cases/GetCart';
import { AuthRequest } from '../../../infrastructure/web/middleware/AuthMiddleware';

export class GetCartController {
    constructor(private readonly getCart: GetCart) { }

    async handle(req: AuthRequest, res: Response): Promise<void> {
        try {
            if (!req.user) throw new Error('User not authenticated');
            const userId = req.user.userId;
            const cart = await this.getCart.execute(userId);
            res.status(200).json(cart);
        } catch (error: any) {
            res.status(400).json({ error: error.message });
        }
    }
}
