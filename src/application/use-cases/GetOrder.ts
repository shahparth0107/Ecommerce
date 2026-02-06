import { Order } from '../../domain/entities/Order';
import { IOrderRepository } from '../../domain/repositories/IOrderRepository';

export class GetOrder {
    constructor(private readonly orderRepository: IOrderRepository) { }

    async execute(id: string, userId: string): Promise<Order | null> {
        return await this.orderRepository.findByIdAndUserId(id, userId);
    }
}
