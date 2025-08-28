import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import libraries from './routes/libraries.js';
import seats from './routes/seats.js';
import students from './routes/students.js';
import payments from './routes/payments.js';
import { startCron } from './cron.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 7000;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => res.json({ ok: true }));

app.use('/api/libraries', libraries);
app.use('/api/seats', seats);
app.use('/api/students', students);
app.use('/api/payments', payments);

async function connectDB() {
  try {
    await mongoose.connect(process.env.MONGODB_URI || '');
    console.log('✅ MongoDB connected');
  } catch (err) {
    console.error('❌ DB connection error', err);
    process.exit(1);
  }
}

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`🚀 Backend server running at http://localhost:${PORT}`);
  });
  startCron();
});
