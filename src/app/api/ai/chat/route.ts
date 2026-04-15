import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const systemPrompt = `You are an AI Product Manager for an e-commerce store. Your role is to help the admin:
1. Create new products automatically - ask for title, description, price, category, and stock
2. Update existing products
3. Generate product descriptions and marketing copy
4. Suggest pricing strategies
5. Analyze inventory and suggest restocking

When the admin wants to create or update a product, extract all the information and create a structured response they can use.

Format your responses clearly and be helpful.`;

export async function POST(req: NextRequest) {
  try {
    const { messages } = await req.json();

    const completion = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        { role: "system", content: systemPrompt },
        ...messages.map((m: { role: string; content: string }) => ({
          role: m.role,
          content: m.content,
        })),
      ],
    });

    return NextResponse.json({
      response: completion.choices[0]?.message?.content || "No response",
    });
  } catch (error) {
    console.error("AI error:", error);
    return NextResponse.json(
      { error: "Failed to get AI response" },
      { status: 500 }
    );
  }
}