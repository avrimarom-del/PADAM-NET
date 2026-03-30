import { MongoClient } from 'mongodb';

let db: any;

export async function connectDB() {
  const uri = process.env.MONGODB_URI!;
  const client = new MongoClient(uri);
  
  try {
    await client.connect();
    db = client.db('soldier-portal');
    console.log('✅ Connected to MongoDB');
    return db;
  } catch (error) {
    console.error('❌ MongoDB connection error:', error);
    throw error;
  }
}

export function getDB() {
  if (!db) {
    throw new Error('Database not connected');
  }
  return db;
}