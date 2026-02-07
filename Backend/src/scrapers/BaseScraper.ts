import { chromium, Browser, Page } from 'playwright';
import * as cheerio from 'cheerio';
import { IScraper, ScrapedProduct } from './types';

export abstract class BaseScraper implements IScraper {
    abstract name: string;
    abstract baseUrl: string;

    async scrape(category?: string): Promise<ScrapedProduct[]> {
        console.log(`Starting scrape for ${this.name}...`);
        let browser: Browser | null = null;
        try {
            browser = await chromium.launch({ headless: true }); // Headless by default
            const page = await browser.newPage();

            // Navigate to the target URL (implement in subclass or here)
            const products = await this.scrapeProducts(page, category);
            return products;
        } catch (error) {
            console.error(`Error scraping ${this.name}:`, error);
            return [];
        } finally {
            if (browser) {
                await browser.close();
            }
        }
    }

    protected abstract scrapeProducts(page: Page, category?: string): Promise<ScrapedProduct[]>;

    protected normalizePrice(priceStr: string): number {
        // Remove non-numeric chars except dot
        const cleanPrice = priceStr.replace(/[^\d.]/g, '');
        return parseFloat(cleanPrice) || 0;
    }
}
