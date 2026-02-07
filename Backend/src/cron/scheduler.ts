import cron from 'node-cron';
import { ScraperManager } from '../services/scraperManager';

const scraperManager = new ScraperManager();

// Schedule scrape every 12 hours
export const initCronJobs = () => {
    cron.schedule('0 */12 * * *', async () => {
        console.log('Running scheduled scrape job...');
        await scraperManager.runAllScrapers();
    });
    console.log('Cron jobs initialized: Scraping every 12 hours.');
};
