import { Request, Response } from 'express';
import { CreateAdmin } from '../../../application/use-cases/auth/CreateAdmin';
import { ListUsers } from '../../../application/use-cases/admin/ListUsers';
import { ListAllOrders } from '../../../application/use-cases/admin/ListAllOrders';

export class AdminController {
    constructor(
        private readonly createAdmin: CreateAdmin,
        private readonly listUsers: ListUsers,
        private readonly listAllOrders: ListAllOrders
    ) { }

    async createHelperAdmin(req: Request, res: Response): Promise<void> {
        try {
            const { name, email, password, contact } = req.body;
            const admin = await this.createAdmin.execute(name, email, password, contact);
            res.status(201).json({ message: 'Admin created successfully', adminId: admin.id });
        } catch (error: any) {
            res.status(400).json({ error: error.message });
        }
    }

    async getAllUsers(req: Request, res: Response): Promise<void> {
        try {
            const users = await this.listUsers.execute();
            res.status(200).json(users);
        } catch (error: any) {
            res.status(500).json({ error: error.message });
        }
    }

    async getAllOrders(req: Request, res: Response): Promise<void> {
        try {
            const orders = await this.listAllOrders.execute();
            res.status(200).json(orders);
        } catch (error: any) {
            res.status(500).json({ error: error.message });
        }
    }
}
