import mongoose from 'mongoose';

const connectDB = async () => {
    try {
        const dbUri = process.env.DATABASE_URI;

        if (!dbUri) {
            throw new Error('DATABASE_URI is not defined in environment variables');
        }

        const conn = await mongoose.connect(dbUri);
        console.log(`MongoDB Connected Successfully`);
    } catch (error) {
        const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
        console.error(`Error connecting to MongoDB: ${errorMessage}`);
        process.exit(1);
    }
};

export default connectDB;
