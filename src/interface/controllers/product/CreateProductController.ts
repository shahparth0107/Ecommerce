import { Request, Response } from 'express';
import { CreateProduct } from '../../../application/use-cases/CreateProduct';

export class CreateProductController {
    constructor(private readonly createProduct: CreateProduct) { }

    async handle(req: Request, res: Response): Promise<void> {
        try {
            const { id, name, price, stock } = req.body;
            const product = await this.createProduct.execute(id, name, price, stock);
            res.status(201).json(product);
        } catch (error: any) {
            res.status(400).json({ error: error.message });
        }
    }
}
