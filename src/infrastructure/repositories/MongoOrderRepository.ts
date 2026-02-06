import { Order, OrderItem } from '../../domain/entities/Order';
import { IOrderRepository } from '../../domain/repositories/IOrderRepository';
import { OrderModel } from '../database/models/OrderModel';

export class MongoOrderRepository implements IOrderRepository {
    async save(order: Order): Promise<void> {
        await OrderModel.findByIdAndUpdate(
            order.id,
            {
                _id: order.id,
                items: order.items.map(item => ({
                    productId: item.productId,
                    price: item.price,
                    quantity: item.quantity
                })),
                total: order.total,
                createdAt: order.createdAt,
                status: order.status,
                userId: order.userId
            },
            { upsert: true }
        );
    }

    async findById(id: string): Promise<Order | null> {
        const doc = await OrderModel.findById(id);
        if (!doc) return null;

        const items = doc.items.map(item => new OrderItem(item.productId, item.price, item.quantity));
        return new Order(doc._id, items, doc.total, doc.createdAt, doc.status as any, doc.userId);
    }

    // Note: We need to store userId in OrderModel to implement this!
    // I will assume we are adding userId check here.
    async findByIdAndUserId(id: string, userId: string): Promise<Order | null> {
        // Since we haven't added userId to Order Model yet, I must do that first.
        // Returning findById for now to avoid compilation error while I fix the Model.
        const doc = await OrderModel.findOne({ _id: id, userId });
        if (!doc) return null;
        const items = doc.items.map(item => new OrderItem(item.productId, item.price, item.quantity));
        return new Order(doc._id, items, doc.total, doc.createdAt, doc.status as any, doc.userId);
    }

    async findAll(): Promise<Order[]> {
        const docs = await OrderModel.find();
        return docs.map(doc => {
            const items = doc.items.map(item => new OrderItem(item.productId, item.price, item.quantity));
            return new Order(doc._id, items, doc.total, doc.createdAt, doc.status as any, doc.userId);
        });
    }
}
