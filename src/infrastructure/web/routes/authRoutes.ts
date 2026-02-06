import { Router } from 'express';
import { RegisterCustomer } from '../../../application/use-cases/auth/RegisterCustomer';
import { LoginUser } from '../../../application/use-cases/auth/LoginUser';
import { MongoUserRepository } from '../../repositories/MongoUserRepository';
import { AuthController } from '../../../interface/controllers/auth/AuthController';

const router = Router();

// Dependencies
const userRepository = new MongoUserRepository();
const registerCustomer = new RegisterCustomer(userRepository);
const loginUser = new LoginUser(userRepository);
const authController = new AuthController(registerCustomer, loginUser);

// Routes
router.post('/register', (req, res) => authController.register(req, res));
router.post('/login', (req, res) => authController.login(req, res));

export default router;
