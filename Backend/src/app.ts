import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';
import productRoutes from './routes/productRoutes';
import adminRoutes from './routes/adminRoutes';
import aiRoutes from './routes/aiRoutes';
import { errorHandler } from './middleware/errorHandler';

dotenv.config();

const app = express();

app.use(cors());
app.use(helmet());
app.use(express.json());

// Routes
app.use('/products', productRoutes);
app.use('/admin', adminRoutes);
app.use('/ai', aiRoutes);

app.get('/', (req, res) => {
    res.send('LoveIt Backend API is running');
});

// Error Handler
app.use(errorHandler);

export default app;
