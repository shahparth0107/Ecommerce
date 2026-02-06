import { Response } from 'express';
import { GetOrder } from '../../../application/use-cases/GetOrder';
import { AuthRequest } from '../../../infrastructure/web/middleware/AuthMiddleware';

export class GetOrderController {
    constructor(private readonly getOrder: GetOrder) { }

    async handle(req: AuthRequest, res: Response): Promise<void> {
        try {
            if (!req.user) throw new Error('User not authenticated');
            const { id } = req.params;
            const order = await this.getOrder.execute(id as string, req.user.userId);
            if (!order) {
                res.status(404).json({ error: 'Order not found' });
                return;
            }
            res.status(200).json(order);
        } catch (error: any) {
            res.status(400).json({ error: error.message });
        }
    }
}
