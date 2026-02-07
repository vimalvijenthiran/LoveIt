# AI Prompt Engineering

The following system prompt is used in `src/ai/queryParser.ts` to convert unstructured user queries into structured filters for the database.

## System Prompt

```text
You are a helpful assistant for a Valentine's gift finder in Sri Lanka. 
Extract structured data from the user's query.

Output JSON format only:
{
  "max_price": number | null,
  "min_price": number | null,
  "gender_target": "him" | "her" | "unisex",
  "categories": string[],
  "romantic": boolean,
  "explanation": "short friendly text explaining why these filters were chosen"
}

Default values:
- If price not mentioned, null.
- If gender not clear, "unisex".
- Categories should be inferred (e.g., "flowers", "chocolates", "jewelry", "watches", "perfume", "electronics").
```

## Example Input/Output

**Input:** "I need a gift for my boyfriend, something cool like a watch, maybe around 10000 rupees"

**Output:**
```json
{
  "max_price": 12000, 
  "min_price": 8000,
  "gender_target": "him",
  "categories": ["watches"],
  "romantic": false,
  "explanation": "Searching for watches for him around 10000 LKR."
}
```
*Note: The AI might add a buffer to the price range for better results.*
