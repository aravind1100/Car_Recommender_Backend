import express from 'express';
import { recommendCars } from '../controllers/carController.js';

const router = express.Router();

router.post('/recommend', recommendCars);

export default router;
