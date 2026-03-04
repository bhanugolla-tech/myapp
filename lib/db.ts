import { MongoClient } from 'mongodb';

const uri = process.env.MONGODB_URI || 'your-default-mongodb-connection-string';
const client = new MongoClient(uri, { useNewUrlParser: true, useUnifiedTopology: true });

let connectionPool;

export const connectToDatabase = async () => {
    if (connectionPool) return connectionPool;

    try {
        connectionPool = await client.connect();
        console.log('MongoDB connected successfully');
        return connectionPool;
    } catch (error) {
        console.error('MongoDB connection error:', error);
        throw new Error('Could not connect to the database');
    }
};

export const getDb = () => {
    if (!connectionPool) throw new Error('Database not connected');
    return connectionPool.db();
};