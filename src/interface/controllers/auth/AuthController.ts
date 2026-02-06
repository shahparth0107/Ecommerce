import { Request, Response } from 'express';
import { RegisterCustomer } from '../../../application/use-cases/auth/RegisterCustomer';
import { LoginUser } from '../../../application/use-cases/auth/LoginUser';

export class AuthController {
    constructor(
        private readonly registerCustomer: RegisterCustomer,
        private readonly loginUser: LoginUser
    ) { }

    async register(req: Request, res: Response): Promise<void> {
        try {
            const { name, email, password, contact } = req.body;
            const user = await this.registerCustomer.execute(name, email, password, contact);
            res.status(201).json({ message: 'User registered successfully', userId: user.id });
        } catch (error: any) {
            res.status(400).json({ error: error.message });
        }
    }

    async login(req: Request, res: Response): Promise<void> {
        try {
            const { email, password } = req.body;
            const { token, user } = await this.loginUser.execute(email, password);
            // Return user details so frontend can display name
            res.status(200).json({
                token,
                user: {
                    id: user.id,
                    name: user.name,
                    email: user.email,
                    role: user.role
                }
            });
        } catch (error: any) {
            res.status(401).json({ error: error.message }); // 401 for login failure
        }
    }
}
