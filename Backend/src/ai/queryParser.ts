import OpenAI from 'openai';
import dotenv from 'dotenv';

dotenv.config();

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});

export interface AIQueryFilter {
    max_price?: number;
    min_price?: number;
    gender_target?: 'him' | 'her' | 'unisex';
    categories?: string[];
    romantic?: boolean;
    explanation?: string;
}

export const parseUserQuery = async (query: string): Promise<AIQueryFilter> => {
    try {
        const response = await openai.chat.completions.create({
            model: "gpt-3.5-turbo",
            messages: [
                {
                    role: "system",
                    content: `You are a helpful assistant for a Valentine's gift finder in Sri Lanka. 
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
          `
                },
                {
                    role: "user",
                    content: query
                }
            ],
            temperature: 0.7,
        });

        const content = response.choices[0]?.message?.content;
        if (!content) return {};

        // Parse JSON
        try {
            return JSON.parse(content);
        } catch (e) {
            console.error("Failed to parse AI response as JSON", content);
            return {};
        }

    } catch (error) {
        console.error("OpenAI API Error:", error);
        return {};
    }
};
