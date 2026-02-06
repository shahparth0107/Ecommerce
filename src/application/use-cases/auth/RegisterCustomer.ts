import { User } from '../../../domain/entities/User';
import { IUserRepository } from '../../../domain/repositories/IUserRepository';
import bcrypt from 'bcryptjs';

export class RegisterCustomer {
    constructor(private readonly userRepository: IUserRepository) { }

    async execute(name: string, email: string, password: string, contact: string): Promise<User> {
        // 1. Check for duplicates (Email)
        const existingUserByEmail = await this.userRepository.findByEmail(email);
        if (existingUserByEmail) {
            throw new Error(`User with email ${email} already exists.`);
        }

        // 2. Check for duplicates (Contact)
        const existingUserByContact = await this.userRepository.findByContact(contact);
        if (existingUserByContact) {
            throw new Error(`User with contact number ${contact} already exists.`);
        }

        // 3. Hash Password
        const passwordHash = await bcrypt.hash(password, 10);

        // 4. Create User (Role hardcoded to 'customer')
        const id = Date.now().toString(); // Simple ID generation
        const user = new User(id, name, email, passwordHash, 'customer', contact);

        // 5. Save
        await this.userRepository.save(user);
        return user;
    }
}
