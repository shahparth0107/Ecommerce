import { Product } from '../../domain/entities/Product';
import { IProductRepository } from '../../domain/repositories/IProductRepository';

export class InMemoryProductRepository implements IProductRepository {
    private products: Map<string, Product> = new Map();

    async findById(id: string): Promise<Product | null> {
        return this.products.get(id) || null;
    }

    async findByNormalizedName(name: string): Promise<Product | null> {
        const normalizedInput = name;
        for (const product of this.products.values()) {
            if (product.name.replace(/\s+/g, '').toLowerCase() === normalizedInput) {
                return product;
            }
        }
        return null;
    }

    async findAll(): Promise<Product[]> {
        return Array.from(this.products.values());
    }

    async save(product: Product): Promise<void> {
        this.products.set(product.id, product);
    }

    async delete(id: string): Promise<void> {
        this.products.delete(id);
    }
}
