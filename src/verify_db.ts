import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { ProductModel } from './infrastructure/database/models/ProductModel';
import { CartModel } from './infrastructure/database/models/CartModel';
import { OrderModel } from './infrastructure/database/models/OrderModel';

dotenv.config();

async function showDatabaseContents() {
    const dbUrl = process.env.DB_URL;
    if (!dbUrl) {
        console.error('DB_URL must be defined in .env');
        return;
    }

    try {
        console.log('Connecting to MongoDB...');
        await mongoose.connect(dbUrl);
        console.log('Connected.');

        console.log('\n--- 📦 PRODUCTS ---');
        const products = await ProductModel.find({});
        console.log(JSON.stringify(products, null, 2));
        console.log(`Total Products: ${products.length}`);

        console.log('\n--- 🛒 CARTS ---');
        const carts = await CartModel.find({});
        console.log(JSON.stringify(carts, null, 2));
        console.log(`Total Carts: ${carts.length}`);

        console.log('\n--- 📦 ORDERS ---');
        const orders = await OrderModel.find({});
        console.log(JSON.stringify(orders, null, 2));
        console.log(`Total Orders: ${orders.length}`);

    } catch (error) {
        console.error('Error querying database:', error);
    } finally {
        await mongoose.disconnect();
        console.log('\nDisconnected from MongoDB.');
    }
}

showDatabaseContents();
