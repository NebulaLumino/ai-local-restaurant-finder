import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

function getClient() {
  return new OpenAI({
    baseURL: "https://api.deepseek.com/v1",
    apiKey: process.env.OPENAI_API_KEY ?? "sk-dummy",
  });
}

export async function POST(req: NextRequest) {
  try {
    const { city, cuisine, budget, preferences } = await req.json();

    const prompt = `You are an AI local restaurant finder. Recommend ONLY authentic local spots in ${city}, avoiding tourist traps.

Preferences:
- City: ${city}
- Cuisine Type: ${cuisine}
- Budget Level: ${budget}
- Additional Preferences: ${preferences}

Provide a curated restaurant guide:
1. 5-7 authentic local restaurants organized by neighborhood (NOT in main tourist areas)
2. For each restaurant: name, neighborhood, what to order, approximate prices in local currency
3. Dishes to try in ${city} for ${cuisine} cuisine with descriptions and price ranges
4. Phrases in the local language to use when ordering ("I'll have...", "The check please", etc.)
5. Warning signs of tourist traps to avoid (location, menu design, prices, reviews)
6. Best times to visit each spot for the authentic experience (breakfast vs. dinner)
7. How to find local hole-in-the-wall spots using apps and signs to look for
8. Dietary accommodation notes (vegetarian, halal, gluten-free) for local spots in ${city}

Format with markdown headers by neighborhood, use emoji sparingly, and include specific dish names.`;

    const client = getClient();
    const completion = await client.chat.completions.create({
      model: "deepseek-chat",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.7,
      max_tokens: 1200,
    });

    return NextResponse.json({ result: completion.choices[0].message.content });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
