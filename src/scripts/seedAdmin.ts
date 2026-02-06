import mongoose from 'mongoose';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import { UserModel } from '../infrastructure/database/models/UserModel';

dotenv.config();

async function seedAdmin() {
    const dbUrl = process.env.DB_URL;
    if (!dbUrl) {
        console.error('DB_URL is not defined');
        process.exit(1);
    }

    try {
        await mongoose.connect(dbUrl);
        console.log('Connected to MongoDB');

        const email = process.env.SUPER_ADMIN_EMAIL;
        const password = process.env.SUPER_ADMIN_PASSWORD;

        if (!email || !password) {
            console.error('SUPER_ADMIN credentials not found in env');
            process.exit(1);
        }

        const existingAdmin = await UserModel.findOne({ role: 'super-admin' });
        if (existingAdmin) {
            console.log('Super Admin already exists.');
            return;
        }

        const passwordHash = await bcrypt.hash(password, 10);

        await UserModel.create({
            _id: 'super-admin-' + Date.now(),
            name: 'Super Admin',
            email,
            passwordHash,
            role: 'super-admin',
            contact: '0000000000'
        });

        console.log(`Super Admin created successfully: ${email}`);

    } catch (error) {
        console.error('Seeding error:', error);
    } finally {
        await mongoose.disconnect();
        console.log('Disconnected');
    }
}

seedAdmin();
