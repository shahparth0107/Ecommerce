import { Router } from 'express';
import { GetCartController } from '../../../interface/controllers/cart/GetCartController';
import { AddToCartController } from '../../../interface/controllers/cart/AddToCartController';
import { RemoveFromCartController } from '../../../interface/controllers/cart/RemoveFromCartController';
import { ClearCartController } from '../../../interface/controllers/cart/ClearCartController';
import { GetCart } from '../../../application/use-cases/GetCart';
import { AddToCart } from '../../../application/use-cases/AddToCart';
import { RemoveFromCart } from '../../../application/use-cases/RemoveFromCart';
import { ClearCart } from '../../../application/use-cases/ClearCart';
import { MongoCartRepository } from '../../repositories/MongoCartRepository';
import { productRepoInstance } from './productRoutes';

import { authMiddleware } from '../middleware/AuthMiddleware';

const router = Router();

// Dependencies
const cartRepository = new MongoCartRepository();
const getCart = new GetCart(cartRepository);
const addToCart = new AddToCart(cartRepository, productRepoInstance);
const removeFromCart = new RemoveFromCart(cartRepository);
const clearCart = new ClearCart(cartRepository);

const getCartController = new GetCartController(getCart);
const addToCartController = new AddToCartController(addToCart);
const removeFromCartController = new RemoveFromCartController(removeFromCart);
const clearCartController = new ClearCartController(clearCart);

export const cartRepoInstance = cartRepository;

// All routes are protected
router.use(authMiddleware);

router.get('/', (req, res) => getCartController.handle(req as any, res));
router.post('/add', (req, res) => addToCartController.handle(req as any, res));
router.post('/remove', (req, res) => removeFromCartController.handle(req as any, res));
router.delete('/', (req, res) => clearCartController.handle(req as any, res));

export default router;
