import { Cart } from '../../domain/entities/Cart';
import { ICartRepository } from '../../domain/repositories/ICartRepository';

export class GetCart {
    constructor(private readonly cartRepository: ICartRepository) { }

    async execute(userId: string): Promise<Cart> {
        const cart = await this.cartRepository.get(userId);
        return cart || new Cart([]);
    }
}
