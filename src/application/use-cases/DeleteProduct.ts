import { IProductRepository } from '../../domain/repositories/IProductRepository';

export class DeleteProduct {
    constructor(private readonly productRepository: IProductRepository) { }

    async execute(id: string): Promise<void> {
        await this.productRepository.delete(id);
    }
}
