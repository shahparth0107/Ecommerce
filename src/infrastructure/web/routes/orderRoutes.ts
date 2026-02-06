import { Router } from 'express';
import { PlaceOrderController } from '../../../interface/controllers/order/PlaceOrderController';
import { GetOrderController } from '../../../interface/controllers/order/GetOrderController';
import { ListOrdersController } from '../../../interface/controllers/order/ListOrdersController';
import { PlaceOrder } from '../../../application/use-cases/PlaceOrder';
import { GetOrder } from '../../../application/use-cases/GetOrder';
import { ListOrders } from '../../../application/use-cases/ListOrders';
import { MongoOrderRepository } from '../../repositories/MongoOrderRepository';
import { productRepoInstance } from './productRoutes';
import { cartRepoInstance } from './cartRoutes';
import { authMiddleware } from '../middleware/AuthMiddleware';

import { DummyPaymentGateway } from '../../payment/DummyPaymentGateway';

const router = Router();

// Dependencies
const orderRepository = new MongoOrderRepository();
const paymentGateway = new DummyPaymentGateway();
const placeOrder = new PlaceOrder(productRepoInstance, orderRepository, cartRepoInstance, paymentGateway);
const getOrder = new GetOrder(orderRepository);
const listOrders = new ListOrders(orderRepository);

const placeOrderController = new PlaceOrderController(placeOrder);
const getOrderController = new GetOrderController(getOrder);
const listOrdersController = new ListOrdersController(listOrders);

// All routes are protected
router.use(authMiddleware);

router.post('/', (req, res) => placeOrderController.handle(req as any, res));
router.get('/:id', (req, res) => getOrderController.handle(req, res));
router.get('/', (req, res) => listOrdersController.handle(req, res));

export default router;
