import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { Database } from './database/connection';
import productRoutes from './web/routes/productRoutes';
import cartRoutes from './web/routes/cartRoutes';
import orderRoutes from './web/routes/orderRoutes';
import authRoutes from './web/routes/authRoutes';
import adminRoutes from './web/routes/adminRoutes';

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// Connect to Database
Database.connect();

// Routes
app.use('/products', productRoutes);
app.use('/cart', cartRoutes);
app.use('/orders', orderRoutes);
app.use('/auth', authRoutes);
app.use('/admin', adminRoutes);

app.get('/', (req, res) => {
    res.send('Hello World!');
});

export default app;
