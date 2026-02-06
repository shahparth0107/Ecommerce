import { Cart, CartItem } from '../../domain/entities/Cart';
import { ICartRepository } from '../../domain/repositories/ICartRepository';
import { IProductRepository } from '../../domain/repositories/IProductRepository';

export class AddToCart {
    constructor(
        private readonly cartRepository: ICartRepository,
        private readonly productRepository: IProductRepository
    ) { }

    async execute(userId: string, productId: string, quantity: number): Promise<Cart> {
        const product = await this.productRepository.findById(productId);
        if (!product) {
            throw new Error('Product not found');
        }

        if (!product.hasStock(quantity)) {
            throw new Error('Insufficient stock');
        }

        let cart = await this.cartRepository.get(userId);
        if (!cart) {
            cart = new Cart([]);
        }

        const existingItemIndex = cart.items.findIndex(item => item.productId === productId);
        if (existingItemIndex > -1) {
            // Create new items array for immutability
            const newItems = [...cart.items];
            newItems[existingItemIndex] = new CartItem(productId, cart.items[existingItemIndex].quantity + quantity);
            cart = new Cart(newItems);
        } else {
            const newItems = [...cart.items, new CartItem(productId, quantity)];
            cart = new Cart(newItems);
        }

        await this.cartRepository.save(userId, cart);
        return cart;
    }
}
