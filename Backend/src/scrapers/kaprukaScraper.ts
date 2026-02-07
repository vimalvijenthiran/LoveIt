import { Page } from 'playwright';
import { BaseScraper } from './BaseScraper';
import { ScrapedProduct } from './types';
import * as cheerio from 'cheerio';

export class KaprukaScraper extends BaseScraper {
    name = 'Kapruka';
    baseUrl = 'https://www.kapruka.com';

    protected async scrapeProducts(page: Page, category: string = 'gifts'): Promise<ScrapedProduct[]> {
        // Kapruka has easier structure usually.
        // Example: /srilanka_delivery/valentines-day-gifts

        const searchUrl = `${this.baseUrl}/shops/specialGifts/valentines.jsp`; // Targeted valentine's page

        console.log(`Navigating to ${searchUrl}`);
        await page.goto(searchUrl, { waitUntil: 'domcontentloaded' });

        const content = await page.content();
        const $ = cheerio.load(content);
        const products: ScrapedProduct[] = [];

        // Kapruka structure often uses 'li.product-item' or similar
        // We will look for common product container classes.

        // Inspecting hypothetical structure based on experience:
        // .product-block or .img-box for images

        // Let's assume a generic selector setup for now, maybe updated later.
        $('.product-item-container, .inner-product-container').each((_: number, element: any) => {
            try {
                const title = $(element).find('.product-name, h2').text().trim();
                const priceStr = $(element).find('.price, .product-price').text().trim();
                const productUrl = $(element).find('a').attr('href') || '';
                const imageUrl = $(element).find('img').attr('src') || '';

                if (title && priceStr) {
                    products.push({
                        title,
                        price: this.normalizePrice(priceStr),
                        imageUrl,
                        productUrl: productUrl.startsWith('/') ? `${this.baseUrl}${productUrl}` : productUrl,
                        store: 'Kapruka',
                        category: 'gifts',
                        genderTarget: 'unisex',
                        romanticScore: 0.7
                    });
                }

            } catch (e) { }
        });

        console.log(`Scraped ${products.length} products from Kapruka`);
        return products;
    }
}
