import { Request, Response } from 'express';
import { PlaceOrder } from '../../../application/use-cases/PlaceOrder';
import { AuthRequest } from '../../../infrastructure/web/middleware/AuthMiddleware';

export class PlaceOrderController {
    constructor(private placeOrder: PlaceOrder) { }

    async handle(req: AuthRequest, res: Response): Promise<void> {
        try {
            if (!req.user) throw new Error('User not authenticated');
            const userId = req.user.userId;
            const order = await this.placeOrder.execute(userId);
            res.status(201).json(order);
        } catch (error: any) {
            res.status(400).json({ message: error.message });
        }
    }
}
