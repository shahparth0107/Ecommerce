import mongoose, { Schema, Document } from 'mongoose';

export interface ICartDocument {
    _id: string; // UserId will be the _id
    items: Array<{
        productId: string;
        quantity: number;
    }>;
}

const CartSchema: Schema = new Schema({
    _id: { type: String, required: true },
    items: [{
        productId: { type: String, required: true },
        quantity: { type: Number, required: true }
    }]
});

export const CartModel = mongoose.model<ICartDocument>('Cart', CartSchema);
