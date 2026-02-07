export interface ScrapedProduct {
    title: string;
    price: number;
    imageUrl: string;
    productUrl: string;
    store: string;
    category: string;
    tags?: string[];
    genderTarget?: string; // 'him', 'her', 'unisex'
    romanticScore?: number;
}

export interface IScraper {
    name: string;
    scrape(category?: string): Promise<ScrapedProduct[]>;
}
