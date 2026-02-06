import mongoose, { Schema, Document } from 'mongoose';

export interface IUserDocument {
    _id: string;
    name: string;
    email: string;
    passwordHash: string;
    role: 'super-admin' | 'admin' | 'customer';
    contact: string;
}

const UserSchema: Schema = new Schema({
    _id: { type: String, required: true },
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    passwordHash: { type: String, required: true },
    role: { type: String, required: true, enum: ['super-admin', 'admin', 'customer'] },
    contact: { type: String, required: true, unique: true }
});

export const UserModel = mongoose.model<IUserDocument>('User', UserSchema);
