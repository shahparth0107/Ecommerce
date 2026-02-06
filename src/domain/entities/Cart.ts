export class CartItem {
    constructor(
        public readonly productId: string,
        public readonly quantity: number
    ) { }
}

export class Cart {
    constructor(
        public readonly items: CartItem[]
    ) { }
}
