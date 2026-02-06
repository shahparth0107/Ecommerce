import { Cart, CartItem } from '../../domain/entities/Cart';
import { ICartRepository } from '../../domain/repositories/ICartRepository';
import { CartModel } from '../database/models/CartModel';

export class MongoCartRepository implements ICartRepository {
    async get(userId: string): Promise<Cart | null> {
        const doc = await CartModel.findById(userId);
        if (!doc) return null;

        const items = doc.items.map(item => new CartItem(item.productId, item.quantity));
        return new Cart(items);
    }

    async save(userId: string, cart: Cart): Promise<void> {
        await CartModel.findByIdAndUpdate(
            userId,
            {
                _id: userId,
                items: cart.items.map(item => ({
                    productId: item.productId,
                    quantity: item.quantity
                }))
            },
            { upsert: true }
        );
    }

    async clear(userId: string): Promise<void> {
        await CartModel.findByIdAndDelete(userId);
    }
}
