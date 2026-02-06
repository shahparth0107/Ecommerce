import { Order } from '../../../domain/entities/Order';
import { IOrderRepository } from '../../../domain/repositories/IOrderRepository';

export class ListAllOrders {
    constructor(private readonly orderRepository: IOrderRepository) { }

    async execute(): Promise<Order[]> {
        return await this.orderRepository.findAll();
    }
}
