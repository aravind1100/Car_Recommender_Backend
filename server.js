import dotenv from 'dotenv';
import express from 'express';
import cors from 'cors';
import carRoutes from './routes/carRoutes.js';

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/cars', carRoutes);

// Basic verification route
app.get('/', (req, res) => {
  res.status(200).json({ message: 'Car Recommender API is running smoothly' });
});

// Port configuration
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
