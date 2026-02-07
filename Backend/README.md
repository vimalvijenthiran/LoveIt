# LoveIt Backend (MVP)

Backend service for LoveIt, an AI-powered Valentine's Day gift discovery platform.

## Tech Stack
- **Node.js** + **Express** + **TypeScript**
- **PostgreSQL** + **Prisma**
- **Playwright** + **Cheerio** (Scraping)
- **OpenAI API** (AI Query Parsing)
- **Node-Cron** (Job Scheduling)

## Setup

1. **Install Dependencies**
   ```bash
   npm install
   ```
   *Note: This will also install Playwright browsers.*

2. **Environment Variables**
   Create a `.env` file based on `.env.example` (or edit the one created):
   ```env
   DATABASE_URL="postgresql://user:password@localhost:5432/loveit_db"
   OPENAI_API_KEY="sk-..."
   PORT=3000
   ```

3. **Database Setup**
   Ensure your PostgreSQL database is running.
   ```bash
   npx prisma generate
   npx prisma db push
   ```

4. **Run Server**
   ```bash
   npm run dev
   ```

## API Documentation
See [API.md](./API.md) for detailed endpoint descriptions.

## Scraping
Scraping runs automatically every 12 hours.
To trigger manually:
```bash
curl -X POST http://localhost:3000/admin/scrape
```
See [SCRAPING_STRATEGY.md](./SCRAPING_STRATEGY.md) for details.

## AI Integration
See [AI_PROMPT.md](./AI_PROMPT.md) for prompt engineering details.
