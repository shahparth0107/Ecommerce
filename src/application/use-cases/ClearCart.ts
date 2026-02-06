import { ICartRepository } from '../../domain/repositories/ICartRepository';

export class ClearCart {
    constructor(private readonly cartRepository: ICartRepository) { }

    async execute(userId: string): Promise<void> {
        await this.cartRepository.clear(userId);
    }
}
