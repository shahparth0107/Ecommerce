import { Request, Response } from 'express';
import { ListOrders } from '../../../application/use-cases/ListOrders';

export class ListOrdersController {
    constructor(private readonly listOrders: ListOrders) { }

    async handle(req: Request, res: Response): Promise<void> {
        try {
            const orders = await this.listOrders.execute();
            res.status(200).json(orders);
        } catch (error: any) {
            res.status(500).json({ error: error.message });
        }
    }
}
