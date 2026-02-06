import { Cart } from '../../domain/entities/Cart';
import { Order, OrderItem } from '../../domain/entities/Order';
import { IProductRepository } from '../../domain/repositories/IProductRepository';
import { IOrderRepository } from '../../domain/repositories/IOrderRepository';
import { ICartRepository } from '../../domain/repositories/ICartRepository';

import { IPaymentGateway } from '../ports/IPaymentGateway';

export class PlaceOrder {
    constructor(
        private readonly productRepository: IProductRepository,
        private readonly orderRepository: IOrderRepository,
        private readonly cartRepository: ICartRepository,
        private readonly paymentGateway: IPaymentGateway
    ) { }

    async execute(userId: string): Promise<Order> {
        const cart = await this.cartRepository.get(userId);
        if (!cart || cart.items.length === 0) {
            throw new Error('Cart is empty');
        }

        const orderItems: OrderItem[] = [];
        let total = 0;

        for (const item of cart.items) {
            const product = await this.productRepository.findById(item.productId);

            if (!product) {
                throw new Error(`Product with ID ${item.productId} not found`);
            }

            if (!product.hasStock(item.quantity)) {
                throw new Error(`Insufficient stock for product ${product.name}`);
            }

            product.decreaseStock(item.quantity);
            await this.productRepository.save(product);

            const orderItem = new OrderItem(product.id, product.price, item.quantity);
            orderItems.push(orderItem);
            total += product.price * item.quantity;
        }

        // Process Payment
        const paymentSuccess = await this.paymentGateway.processPayment(total);
        if (!paymentSuccess) {
            throw new Error('Payment failed');
        }

        const order = new Order(
            new Date().getTime().toString(),
            orderItems,
            total,
            new Date(),
            'PAID',
            userId
        );

        await this.orderRepository.save(order);
        await this.cartRepository.clear(userId); // Clear cart after order

        return order;
    }
}
