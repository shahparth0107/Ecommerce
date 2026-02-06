import { Cart } from '../../domain/entities/Cart';
import { ICartRepository } from '../../domain/repositories/ICartRepository';

export class InMemoryCartRepository implements ICartRepository {
    private carts: Map<string, Cart> = new Map();

    async get(userId: string): Promise<Cart | null> {
        return this.carts.get(userId) || null;
    }

    async save(userId: string, cart: Cart): Promise<void> {
        this.carts.set(userId, cart);
    }

    async clear(userId: string): Promise<void> {
        this.carts.delete(userId);
    }
}
