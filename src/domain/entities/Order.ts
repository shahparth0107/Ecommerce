export class OrderItem {
    constructor(
        public readonly productId: string,
        public readonly price: number,
        public readonly quantity: number
    ) { }
}

export class Order {
    constructor(
        public readonly id: string,
        public readonly items: OrderItem[],
        public readonly total: number,
        public readonly createdAt: Date,
        public readonly status: 'PENDING' | 'PAID' | 'SHIPPED' | 'DELIVERED',
        public readonly userId: string
    ) { }
}
