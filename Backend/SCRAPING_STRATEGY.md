# Scraping Strategy & Cron Jobs

## Strategy
We use **Playwright** for robust browser automation and **Cheerio** for fast HTML parsing once the page is loaded.

### Frequency
- The scraping job runs every **12 hours** (at 00:00 and 12:00).
- Configured via `node-cron` in `src/cron/scheduler.ts`.
- Cron Expression: `0 */12 * * *`.

### Target Sites
1. **Daraz.lk**:
   - Uses dynamic loading. Playwright waits for network idle.
   - Selectors are often obfuscated, so we rely on structural classes or specific container attributes.
2. **Kapruka.com**:
   - More static structure. 
   - Uses standard CSS selectors for product grids.
3. **Singer.lk** (Planned):
   - Similar to Kapruka.

### Data Normalization
- **Prices**: All prices are converted to LKRs (Numbers). Non-numeric characters (Rs, LKR) are stripped.
- **Images**: Relative URLs are converted to absolute URLs based on the scrape source.
- **Deduplication**: We use `productUrl` as a unique key in the database `upsert` operation to prevent duplicates and update existing prices.

### Reliability
- **Error Handling**: Each scraper runs in a try-catch block. Failure of one site does not stop the others.
- **Concurrency**: Scrapers run sequentially in the MVP to minimize resource usage (RAM), but can be parallelized easily.
