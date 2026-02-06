import { Request, Response } from 'express';
import { DeleteProduct } from '../../../application/use-cases/DeleteProduct';

export class DeleteProductController {
    constructor(private readonly deleteProduct: DeleteProduct) { }

    async handle(req: Request, res: Response): Promise<void> {
        const { id } = req.params;
        try {
            await this.deleteProduct.execute(id as string);
            res.status(204).send();
        } catch (error: any) {
            res.status(400).json({ error: error.message });
        }
    }
}
