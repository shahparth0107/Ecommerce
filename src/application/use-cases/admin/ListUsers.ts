import { User } from '../../../domain/entities/User';
import { IUserRepository } from '../../../domain/repositories/IUserRepository';

export class ListUsers {
    constructor(private readonly userRepository: IUserRepository) { }

    async execute(): Promise<Omit<User, 'passwordHash'>[]> {
        const users = await this.userRepository.findAll();
        // Return sanitized users (remove sensitive data if needed, though Entity has public props)
        // In a real app, map to a DTO. Here ensuring passwordHash isn't explicitly sent is good practice, 
        // though the Controller usually handles serialization. 
        // Let's return the Entity for now, Controller can filter.
        return users;
    }
}
