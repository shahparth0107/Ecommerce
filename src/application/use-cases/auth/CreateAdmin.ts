import { User } from '../../../domain/entities/User';
import { IUserRepository } from '../../../domain/repositories/IUserRepository';
import bcrypt from 'bcryptjs';

export class CreateAdmin {
    constructor(private readonly userRepository: IUserRepository) { }

    async execute(name: string, email: string, password: string, contact: string): Promise<User> {
        // Note: Authorization is handled by Middleware, this Use Case assumes it's allowed.

        const existingUserByEmail = await this.userRepository.findByEmail(email);
        if (existingUserByEmail) {
            throw new Error(`User with email ${email} already exists.`);
        }

        const existingUserByContact = await this.userRepository.findByContact(contact);
        if (existingUserByContact) {
            throw new Error(`User with contact number ${contact} already exists.`);
        }

        const passwordHash = await bcrypt.hash(password, 10);
        const id = Date.now().toString();
        const user = new User(id, name, email, passwordHash, 'admin', contact);

        await this.userRepository.save(user);
        return user;
    }
}
