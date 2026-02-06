import mongoose, { Schema, Document } from 'mongoose';

export interface IOrderDocument {
    _id: string;
    items: Array<{
        productId: string;
        price: number;
        quantity: number;
    }>;
    total: number;
    createdAt: Date;
    status: string;
    userId: string;
}

const OrderSchema: Schema = new Schema({
    _id: { type: String, required: true },
    userId: { type: String, required: true },
    items: [{
        productId: { type: String, required: true },
        price: { type: Number, required: true },
        quantity: { type: Number, required: true }
    }],
    total: { type: Number, required: true },
    createdAt: { type: Date, required: true },
    status: { type: String, required: true, enum: ['PENDING', 'PAID', 'SHIPPED', 'DELIVERED'], default: 'PENDING' }
});

export const OrderModel = mongoose.model<IOrderDocument>('Order', OrderSchema);
