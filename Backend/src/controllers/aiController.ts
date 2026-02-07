import { Request, Response } from 'express';
import { parseUserQuery } from '../ai/queryParser';
import { ProductService } from '../services/productService';

const productService = new ProductService();

export const searchWithAI = async (req: Request, res: Response) => {
    const { query } = req.body;

    if (!query) {
        return res.status(400).json({ error: 'Query is required' });
    }

    try {
        // 1. Get filters from AI
        const filters = await parseUserQuery(query);

        // 2. Map AI filters to DB query
        const dbQuery: any = {};
        if (filters.max_price) dbQuery.maxPrice = filters.max_price;
        if (filters.min_price) dbQuery.minPrice = filters.min_price;
        if (filters.gender_target) dbQuery.genderTarget = filters.gender_target;
        // Categories handling might need "in" logic if multiple, simplified for now
        if (filters.categories && filters.categories.length > 0) {
            // If strict matching: dbQuery.category = filters.categories[0]; 
            // For MVP, maybe search title or leave category filter loose if array
        }

        // 3. Search DB
        const results = await productService.getProducts(dbQuery);

        res.json({
            ai_interpretation: filters,
            results: results.products,
            total: results.total
        });

    } catch (error) {
        console.error('AI Search Error:', error);
        res.status(500).json({ error: 'AI search failed' });
    }
};
