import { User } from '../../../domain/entities/User';
import { IUserRepository } from '../../../domain/repositories/IUserRepository';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

export class LoginUser {
    constructor(private readonly userRepository: IUserRepository) { }

    async execute(email: string, password: string): Promise<{ token: string; user: User }> {
        const user = await this.userRepository.findByEmail(email);
        if (!user) {
            throw new Error('Invalid email or password.');
        }

        const isPasswordValid = await bcrypt.compare(password, user.passwordHash);
        if (!isPasswordValid) {
            throw new Error('Invalid email or password.');
        }

        const secret = process.env.JWT_SECRET;
        if (!secret) {
            throw new Error('JWT_SECRET is not defined.');
        }

        const token = jwt.sign(
            { userId: user.id, role: user.role, email: user.email },
            secret,
            { expiresIn: '1h' }
        );

        return { token, user };
    }
}
