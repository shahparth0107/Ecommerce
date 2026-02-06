import { Router } from 'express';
import { CreateAdmin } from '../../../application/use-cases/auth/CreateAdmin';
import { MongoUserRepository } from '../../repositories/MongoUserRepository';
import { AdminController } from '../../../interface/controllers/admin/AdminController';
import { authMiddleware } from '../middleware/AuthMiddleware';
import { requireRole } from '../middleware/RoleMiddleware';
import { ListUsers } from '../../../application/use-cases/admin/ListUsers';
import { ListAllOrders } from '../../../application/use-cases/admin/ListAllOrders';
import { MongoOrderRepository } from '../../repositories/MongoOrderRepository';

const router = Router();

// Dependencies
const userRepository = new MongoUserRepository();
const orderRepository = new MongoOrderRepository();
const createAdmin = new CreateAdmin(userRepository);
const listUsers = new ListUsers(userRepository);
const listAllOrders = new ListAllOrders(orderRepository);

const adminController = new AdminController(createAdmin, listUsers, listAllOrders);

// Routes
// Only Super Admin can create other admins
router.post(
    '/create',
    authMiddleware,
    requireRole(['super-admin']),
    (req, res) => adminController.createHelperAdmin(req, res)
);

// Admin Dashboard (Admins & Super Admins)
router.get(
    '/users',
    authMiddleware,
    requireRole(['admin', 'super-admin']),
    (req, res) => adminController.getAllUsers(req, res)
);

router.get(
    '/orders',
    authMiddleware,
    requireRole(['admin', 'super-admin']),
    (req, res) => adminController.getAllOrders(req, res)
);

export default router;
