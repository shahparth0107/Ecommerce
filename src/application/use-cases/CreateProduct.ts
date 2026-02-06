import { Product } from '../../domain/entities/Product';
import { IProductRepository } from '../../domain/repositories/IProductRepository';

export class CreateProduct {
    constructor(private readonly productRepository: IProductRepository) { }

    async execute(id: string | undefined, name: string, price: number, stock: number): Promise<Product> {
        const normalizedInputName = name.replace(/\s+/g, '').toLowerCase();

        // 1. Check if ID exists (Update scenario) - Only if ID is provided
        if (id) {
            const existingProductById = await this.productRepository.findById(id);
            if (existingProductById) {
                const existingNormalizedName = existingProductById.name.replace(/\s+/g, '').toLowerCase();
                if (existingNormalizedName !== normalizedInputName) {
                    throw new Error(`Product with ID ${id} already exists. Name cannot be changed (Existing: '${existingProductById.name}', New: '${name}').`);
                }
                // Update: Create new instance with same ID/Name but new Price/Stock
                const updatedProduct = new Product(id, name, price, stock);
                await this.productRepository.save(updatedProduct);
                return updatedProduct;
            }
        }

        // 2. Check if Name exists with different ID (Create scenario)
        const existingProductByName = await this.productRepository.findByNormalizedName(normalizedInputName);
        if (existingProductByName) {
            throw new Error(`Product with name '${name}' already exists with ID ${existingProductByName.id}.`);
        }

        // 3. Create new
        // Generate a random ID if not provided. ideally use UUID or Mongo ObjectId.
        // Since we are using string IDs, we'll generate a simple random string or use crypto if available.
        // Using Date + Random for simplicity/compatibility or just a placeholder if repository generates it? 
        // But Repository uses .findByIdAndUpdate with product.id, so we MUST provide it.
        const finalId = id || `prod-${Date.now()}-${Math.floor(Math.random() * 1000)}`;

        const product = new Product(finalId, name, price, stock);
        await this.productRepository.save(product);
        return product;
    }
}
