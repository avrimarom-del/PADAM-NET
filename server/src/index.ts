import express from "express";
import dotenv from "dotenv";
import linksRouter from './routes/links';
import { connectDB } from './db';

dotenv.config();

const app = express();

app.use(express.json());

const PORT = process.env.PORT || 5000;

app.use('/api/links', linksRouter);

const startServer = async () => {
  try {
    await connectDB();
    console.log('✅ Connected to MongoDB');
  } catch (error) {
    console.log('⚠️  MongoDB not available, using mock data');
  }
  
  app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
  });
};

startServer();


