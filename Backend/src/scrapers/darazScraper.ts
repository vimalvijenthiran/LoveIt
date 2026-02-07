import { Page } from 'playwright';
import { BaseScraper } from './BaseScraper';
import { ScrapedProduct } from './types';
import * as cheerio from 'cheerio';

export class DarazScraper extends BaseScraper {
    name = 'Daraz';
    baseUrl = 'https://www.daraz.lk';

    // Mapping simple categories to Daraz search URLs or category pages
    private categoryUrls: Record<string, string> = {
        'jewelry': '/jewellery-watches/',
        'watches': '/mens-watches/',
        'perfume': '/health-beauty/fragrances/',
        'chocolates': '/groceries-chocolate-snacks/',
        'gifts': '/gifts/'
    };

    protected async scrapeProducts(page: Page, category: string = 'gifts'): Promise<ScrapedProduct[]> {
        const urlPath = this.categoryUrls[category] || this.categoryUrls['gifts'];
        const targetUrl = `${this.baseUrl}${urlPath}`;

        console.log(`Navigating to ${targetUrl}`);
        await page.goto(targetUrl, { waitUntil: 'networkidle' });

        // Daraz loads products dynamically, might need to scroll or wait for selector
        // Common selector for product card in Daraz: .gridItem--Yd0sa (class names might change, using generic attributes if possible or inspecting)
        // For stability in MVP, we try to use broader selectors or check the DOM.
        // Assuming structure: div[data-qa-locator="product-item"] or specific classes. 
        // Classes like "gridItem--..." are common.

        // Wait for product grid
        try {
            await page.waitForSelector('.box--Mj3Q7', { timeout: 10000 }); // Main container wrapper often has 'box'
        } catch (e) {
            console.log('Timeout waiting for selector, trying to parse anyway');
        }

        const content = await page.content();
        const $ = cheerio.load(content);
        const products: ScrapedProduct[] = [];

        // Select product cards. 
        // Note: Daraz class names are obfuscated (e.g. .gridItem--Yd0sa). 
        // Need to rely on structure or frequent updates. 
        // Strategy: Look for specific container structure.

        // Attempt 1: Specific class for product card (may need updating)
        // .gridItem--Yd0sa is common for the grid item.
        // .title--wFj93 for title.
        // .price--NVB62 for price.
        // .image--WOyuZ for image.

        // Since I can't browse to verify, I'll use a generic approach or common known classes.
        // fallback: look for 'div[data-tracking="product-card"]' if exists, or standard grid classes.

        $('.gridItem--Yd0sa, .card-jfy-item').each((_: number, element: any) => {
            try {
                const title = $(element).find('.title--wFj93, .card-jfy-title').text().trim();
                const priceStr = $(element).find('.price--NVB62, .card-jfy-price').text().trim();
                const productUrl = $(element).find('a').attr('href') || '';
                const imageUrl = $(element).find('img').attr('src') || '';

                if (title && priceStr) {
                    products.push({
                        title,
                        price: this.normalizePrice(priceStr),
                        imageUrl: imageUrl.startsWith('//') ? `https:${imageUrl}` : imageUrl,
                        productUrl: productUrl.startsWith('//') ? `https:${productUrl}` : (productUrl.startsWith('/') ? `${this.baseUrl}${productUrl}` : productUrl),
                        store: 'Daraz',
                        category: category,
                        genderTarget: 'unisex', // Default, logic to refine later
                        romanticScore: 0.5 // Default
                    });
                }
            } catch (err) {
                console.error('Error parsing product', err);
            }
        });

        console.log(`Scraped ${products.length} products from Daraz`);
        return products;
    }
}
