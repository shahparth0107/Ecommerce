import mongoose from 'mongoose';

export class Database {
    static async connect(): Promise<void> {
        const dbUrl = process.env.DB_URL;
        if (!dbUrl) {
            console.error('DB_URL must be defined in .env');
            process.exit(1);
        }

        try {
            await mongoose.connect(dbUrl);
            console.log('Connected to MongoDB');
        } catch (error) {
            console.error('Database connection error:', error);
            process.exit(1);
        }
    }
}
