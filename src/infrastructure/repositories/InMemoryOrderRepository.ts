import { Order } from '../../domain/entities/Order';
import { IOrderRepository } from '../../domain/repositories/IOrderRepository';

export class InMemoryOrderRepository implements IOrderRepository {
    private orders: Map<string, Order> = new Map();

    async save(order: Order): Promise<void> {
        this.orders.set(order.id, order);
    }

    async findById(id: string): Promise<Order | null> {
        return this.orders.get(id) || null;
    }

    async findByIdAndUserId(id: string, userId: string): Promise<Order | null> {
        const order = this.orders.get(id);
        if (order && order.userId === userId) {
            return order;
        }
        return null;
    }

    async findAll(): Promise<Order[]> {
        return Array.from(this.orders.values());
    }
}
