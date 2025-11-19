import express from 'express';
import cors from 'cors';
import connectDB from './config/Db.js';
import authRoutes from './routes/Auth.js';

// Connect to database
connectDB();

const app = express();

// Middleware
app.use(cors({
  origin: 'http://localhost:5173', // Allow requests from the frontend
  credentials: true
}));
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);

// Simple test route
app.get('/api/test', (req, res) => {
  res.json({ message: 'Server is running!' });
});

// Hardcoded port
const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});