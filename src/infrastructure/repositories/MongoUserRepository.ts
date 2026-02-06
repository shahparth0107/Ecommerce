import { User, UserRole } from '../../domain/entities/User';
import { IUserRepository } from '../../domain/repositories/IUserRepository';
import { UserModel } from '../database/models/UserModel';

export class MongoUserRepository implements IUserRepository {
    async save(user: User): Promise<void> {
        await UserModel.findByIdAndUpdate(
            user.id,
            {
                _id: user.id,
                name: user.name,
                email: user.email,
                passwordHash: user.passwordHash,
                role: user.role,
                contact: user.contact
            },
            { upsert: true }
        );
    }

    async findByEmail(email: string): Promise<User | null> {
        const doc = await UserModel.findOne({ email });
        if (!doc) return null;
        return this.toEntity(doc);
    }

    async findByContact(contact: string): Promise<User | null> {
        const doc = await UserModel.findOne({ contact });
        if (!doc) return null;
        return this.toEntity(doc);
    }

    async findById(id: string): Promise<User | null> {
        const doc = await UserModel.findById(id);
        if (!doc) return null;
        return this.toEntity(doc);
    }

    async findAll(): Promise<User[]> {
        const docs = await UserModel.find();
        return docs.map(doc => this.toEntity(doc));
    }

    private toEntity(doc: any): User {
        return new User(
            doc._id,
            doc.name,
            doc.email,
            doc.passwordHash,
            doc.role as UserRole,
            doc.contact
        );
    }
}
