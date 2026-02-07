import { Request, Response } from 'express';
import { ProductService } from '../services/productService';

const productService = new ProductService();

export const getProducts = async (req: Request, res: Response) => {
    try {
        const filters = req.query;
        const result = await productService.getProducts(filters);
        res.json(result);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch products' });
    }
};
