import { Request, Response } from 'express';
import { ScraperManager } from '../services/scraperManager';

const scraperManager = new ScraperManager();

export const triggerScrape = async (req: Request, res: Response) => {
    try {
        // Run in background, don't wait for response
        scraperManager.runAllScrapers().then(results => {
            console.log('Manual scrape completed', results);
        });

        res.json({ message: 'Scraping job triggered in background' });
    } catch (error) {
        res.status(500).json({ error: 'Failed to trigger scrape' });
    }
};
