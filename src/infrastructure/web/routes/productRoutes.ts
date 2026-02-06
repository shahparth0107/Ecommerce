import { Router } from 'express';
import { CreateProductController } from '../../../interface/controllers/product/CreateProductController';
import { GetProductController } from '../../../interface/controllers/product/GetProductController';
import { ListProductsController } from '../../../interface/controllers/product/ListProductsController';
import { CreateProduct } from '../../../application/use-cases/CreateProduct';
import { GetProduct } from '../../../application/use-cases/GetProduct';
import { ListProducts } from '../../../application/use-cases/ListProducts';
import { DeleteProduct } from '../../../application/use-cases/DeleteProduct';
import { DeleteProductController } from '../../../interface/controllers/product/DeleteProductController';
import { authMiddleware } from '../middleware/AuthMiddleware';
import { requireRole } from '../middleware/RoleMiddleware';
import { MongoProductRepository } from '../../repositories/MongoProductRepository';

const router = Router();

// Dependencies (Composition Root) - In a real app, use DI container
const productRepository = new MongoProductRepository();
const createProduct = new CreateProduct(productRepository);
const getProduct = new GetProduct(productRepository);
const listProducts = new ListProducts(productRepository);
const deleteProduct = new DeleteProduct(productRepository);

const createProductController = new CreateProductController(createProduct);
const getProductController = new GetProductController(getProduct);
const listProductsController = new ListProductsController(listProducts);
const deleteProductController = new DeleteProductController(deleteProduct);

// Export instances to be shared (e.g. for Cart/Order who need productRepo)
export const productRepoInstance = productRepository;

// Public Routes
router.get('/:id', (req, res) => getProductController.handle(req, res));
router.get('/', (req, res) => listProductsController.handle(req, res));

// Admin Routes (Protected)
router.post(
    '/',
    authMiddleware,
    requireRole(['admin', 'super-admin']),
    (req, res) => createProductController.handle(req, res)
);

router.delete(
    '/:id',
    authMiddleware,
    requireRole(['admin', 'super-admin']),
    (req, res) => deleteProductController.handle(req, res)
);

export default router;
