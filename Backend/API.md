# LoveIt Backend API Documentation

Base URL: `http://localhost:3000` (or production URL)

## Products

### GET /products
Retrieve a list of aggregated products with filtering capabilities.

**Query Parameters:**
- `price_min` (optional, number): Minimum price in LKR.
- `price_max` (optional, number): Maximum price in LKR.
- `category` (optional, string): Filter by category (e.g., "jewelry").
- `store` (optional, string): Filter by store name (e.g., "Daraz").
- `gender_target` (optional, string): "him", "her", or "unisex".
- `limit` (optional, number): Number of results to return (default: 20).
- `offset` (optional, number): Pagination offset (default: 0).

**Response:**
```json
{
  "products": [
    {
      "id": "uuid",
      "title": "Red Roses Bouquet",
      "price": 4500,
      "imageUrl": "https://...",
      "productUrl": "https://...",
      "store": "Kapruka",
      "category": "flowers",
      "genderTarget": "her",
      "romanticScore": 0.9,
      "scrapedAt": "2023-02-14T10:00:00Z"
    }
  ],
  "total": 150
}
```

## AI Search

### POST /ai/search
Search for products using natural language queries.

**Body:**
```json
{
  "query": "something romantic for my girlfriend under 5000"
}
```

**Response:**
```json
{
  "ai_interpretation": {
    "max_price": 5000,
    "gender_target": "her",
    "categories": ["flowers", "chocolates"],
    "romantic": true,
    "explanation": "Looking for romantic gifts like flowers or chocolates within budget."
  },
  "results": [ ...products ], // Ranked by AI relevance
  "total": 45
}
```

## Admin

### POST /admin/scrape
Manually trigger the scraping job for all configured sites.

**Body:** None

**Response:**
```json
{
  "message": "Scraping job triggered in background"
}
```
