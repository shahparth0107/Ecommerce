import { Order } from '../entities/Order';

export interface IOrderRepository {
    save(order: Order): Promise<void>;
    findById(id: string): Promise<Order | null>;
    findByIdAndUserId(id: string, userId: string): Promise<Order | null>;
    findAll(): Promise<Order[]>;
}
