# Deployment Checklist for LoveIt Backend

## Environment Variables
- [ ] Set `DATABASE_URL` (Supabase connection string)
- [ ] Set `OPENAI_API_KEY`
- [ ] Set `PORT` (Usually provided by platform like Railway/Fly)

## Database
- [ ] Run migrations: `npx prisma migrate deploy`
- [ ] Seed initial data if necessary (optional)

## Platform (Railway/Fly.io)
- [ ] Connect repository
- [ ] Add Start Command: `npm start`
- [ ] Ensure Build Command runs: `npm run build`
- [ ] Verify Node version (v18+)

## Cron Jobs
- [ ] Ensure the server stays awake or use a dedicated worker if platform sleeps (Railway free tier sleeps). 
- [ ] Verify logs to see if cron is triggering.

## Scraping
- [ ] Test scrapers on production environment (some IPs might be blocked).
- [ ] Monitor memory usage (Playwright is heavy).

## Logging
- [ ] Check logs for any startup errors.
