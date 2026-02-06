export class Product {
    constructor(
        public readonly id: string,
        public readonly name: string,
        public readonly price: number,
        public stock: number
    ) { }

    hasStock(quantity: number): boolean {
        return this.stock >= quantity;
    }

    decreaseStock(quantity: number): void {
        if (!this.hasStock(quantity)) {
            throw new Error('Insufficient stock');
        }
        this.stock -= quantity;
    }
}
