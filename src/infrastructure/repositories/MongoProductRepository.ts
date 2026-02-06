import { Product } from '../../domain/entities/Product';
import { IProductRepository } from '../../domain/repositories/IProductRepository';
import { ProductModel } from '../database/models/ProductModel';

export class MongoProductRepository implements IProductRepository {
    async findById(id: string): Promise<Product | null> {
        const doc = await ProductModel.findById(id);
        if (!doc) return null;
        return new Product(doc._id, doc.name, doc.price, doc.stock);
    }

    async findByNormalizedName(name: string): Promise<Product | null> {
        const doc = await ProductModel.findOne({ normalizedName: name });
        if (!doc) return null;
        return new Product(doc._id, doc.name, doc.price, doc.stock);
    }

    async findAll(): Promise<Product[]> {
        const docs = await ProductModel.find();
        return docs.map(doc => new Product(doc._id, doc.name, doc.price, doc.stock));
    }

    async save(product: Product): Promise<void> {
        await ProductModel.findByIdAndUpdate(
            product.id,
            {
                _id: product.id,
                name: product.name,
                normalizedName: product.name.replace(/\s+/g, '').toLowerCase(),
                price: product.price,
                stock: product.stock
            },
            { upsert: true }
        );
    }

    async delete(id: string): Promise<void> {
        await ProductModel.findByIdAndDelete(id);
    }
}
