import { Request, Response } from 'express';
import { ListProducts } from '../../../application/use-cases/ListProducts';

export class ListProductsController {
    constructor(private readonly listProducts: ListProducts) { }

    async handle(req: Request, res: Response): Promise<void> {
        try {
            const products = await this.listProducts.execute();
            res.status(200).json(products);
        } catch (error: any) {
            res.status(500).json({ error: error.message });
        }
    }
}
