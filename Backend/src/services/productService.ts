import prisma from '../db/prisma';
import { ScrapedProduct } from '../scrapers/types';

export class ProductService {

    async saveScrapedProducts(products: ScrapedProduct[]) {
        let savedCount = 0;
        for (const product of products) {
            if (!product.title || !product.price) continue;

            try {
                await prisma.product.upsert({
                    where: { productUrl: product.productUrl },
                    update: {
                        price: product.price,
                        title: product.title,
                        imageUrl: product.imageUrl,
                        tags: product.tags || [],
                        scrapedAt: new Date()
                    },
                    create: {
                        title: product.title,
                        price: product.price,
                        imageUrl: product.imageUrl,
                        productUrl: product.productUrl,
                        store: product.store,
                        category: product.category,
                        tags: product.tags || [],
                        genderTarget: product.genderTarget || 'unisex',
                        romanticScore: product.romanticScore || 0.5,
                    }
                });
                savedCount++;
            } catch (err) {
                console.error(`Error saving product ${product.title}`, err);
            }
        }
        return savedCount;
    }

    async getProducts(filters: any) {
        const {
            minPrice,
            maxPrice,
            category,
            store,
            genderTarget,
            limit = 20,
            offset = 0
        } = filters;

        const where: any = {};

        if (minPrice || maxPrice) {
            where.price = {};
            if (minPrice) where.price.gte = parseFloat(minPrice);
            if (maxPrice) where.price.lte = parseFloat(maxPrice);
        }

        if (category) where.category = category;
        if (store) where.store = store;
        if (genderTarget) where.genderTarget = genderTarget;

        const products = await prisma.product.findMany({
            where,
            skip: parseInt(offset),
            take: parseInt(limit),
            orderBy: { romanticScore: 'desc' } // Default ranking
        });

        const total = await prisma.product.count({ where });

        return { products, total };
    }
}
