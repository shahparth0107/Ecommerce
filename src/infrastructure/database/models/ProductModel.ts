import mongoose, { Schema, Document } from 'mongoose';

export interface IProductDocument {
    _id: string; // We map this to our entity id
    name: string;
    normalizedName: string;
    price: number;
    stock: number;
}

const ProductSchema: Schema = new Schema({
    _id: { type: String, required: true },
    name: { type: String, required: true },
    normalizedName: { type: String, required: true },
    price: { type: Number, required: true },
    stock: { type: Number, required: true }
});

export const ProductModel = mongoose.model<IProductDocument>('Product', ProductSchema);
