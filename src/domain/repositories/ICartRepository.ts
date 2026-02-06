import { Cart } from '../entities/Cart';

export interface ICartRepository {
    get(userId: string): Promise<Cart | null>;
    save(userId: string, cart: Cart): Promise<void>;
    clear(userId: string): Promise<void>;
}
