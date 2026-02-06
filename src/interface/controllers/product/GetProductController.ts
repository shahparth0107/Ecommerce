import { Request, Response } from 'express';
import { GetProduct } from '../../../application/use-cases/GetProduct';

export class GetProductController {
    constructor(private readonly getProduct: GetProduct) { }

    async handle(req: Request, res: Response): Promise<void> {
        try {
            const { id } = req.params as { id: string };
            const product = await this.getProduct.execute(id);
            if (product) {
                res.status(200).json(product);
            } else {
                res.status(404).json({ error: 'Product not found' });
            }
        } catch (error: any) {
            res.status(500).json({ error: error.message });
        }
    }
}
