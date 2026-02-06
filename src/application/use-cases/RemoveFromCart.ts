import { Cart, CartItem } from '../../domain/entities/Cart';
import { ICartRepository } from '../../domain/repositories/ICartRepository';

export class RemoveFromCart {
    constructor(private readonly cartRepository: ICartRepository) { }

    async execute(userId: string, productId: string): Promise<Cart> {
        let cart = await this.cartRepository.get(userId);
        if (!cart) {
            return new Cart([]);
        }

        const newItems = cart.items.filter(item => item.productId !== productId);
        const newCart = new Cart(newItems);

        await this.cartRepository.save(userId, newCart);
        return newCart;
    }
}
