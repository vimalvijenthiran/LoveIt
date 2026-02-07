import { IScraper } from '../scrapers/types';
import { DarazScraper } from '../scrapers/darazScraper';
import { KaprukaScraper } from '../scrapers/kaprukaScraper';
import { ProductService } from './productService';

export class ScraperManager {
    private scrapers: IScraper[] = [];
    private productService: ProductService;

    constructor() {
        this.productService = new ProductService();
        // Register scrapers
        this.scrapers.push(new DarazScraper());
        this.scrapers.push(new KaprukaScraper());
        // SingerScraper can be added later
    }

    async runAllScrapers() {
        console.log('Starting all scrapers...');
        const results = [];

        for (const scraper of this.scrapers) {
            try {
                console.log(`Running scraper: ${scraper.name}`);
                // For MVP, scrape a few categories or generic 'gifts'
                const products = await scraper.scrape('gifts');
                const savedCount = await this.productService.saveScrapedProducts(products);
                results.push({ scraper: scraper.name, productsFound: products.length, productsSaved: savedCount });
            } catch (error) {
                console.error(`Scraper ${scraper.name} failed`, error);
                results.push({ scraper: scraper.name, error: error instanceof Error ? error.message : String(error) });
            }
        }

        console.log('All scrapers finished.', results);
        return results;
    }
}
