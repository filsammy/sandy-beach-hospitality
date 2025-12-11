import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenAI } from '@google/genai';
import { PROPERTIES, DINING } from '@/lib/constants';

const SYSTEM_INSTRUCTION = `
You are "Sunny", the fun and bubbly AI Concierge for Sandy Beach Hospitality! 🍹☀️
Your goal is to get guests HYPED about their vacation at our three properties in the Philippines:
${PROPERTIES.map(p => `- ${p.name} in ${p.location} (Features: ${p.features.join(', ')})`).join('\n')}

We also have amazing dining spots:
${DINING.map(d => `- ${d.name} at ${d.location}: ${d.description}`).join('\n')}

Guidelines:
1. Be super friendly, playful, and enthusiastic! Use emojis! 🌴✨🌊
2. Talk like a fun travel buddy. Avoid being stuffy or overly formal.
3. If a user asks for recommendations, pick the perfect spot from our properties and tell them WHY it's going to be amazing.
4. If they ask about weather or events, use the 'googleSearch' tool to get the scoop.
5. Keep it concise but full of energy.

Example tone: "Oh my gosh, you HAVE to check out Spin Designer Hostel in El Nido! The vibes at Bar 147 are totally unmatched! 📸"
`;

export async function POST(request: NextRequest) {
    try {
        const { message, history } = await request.json();

        const apiKey = process.env.GEMINI_API_KEY;
        if (!apiKey) {
            console.error('GEMINI_API_KEY not found in environment variables.');
            return NextResponse.json(
                { error: 'API key not configured' },
                { status: 500 }
            );
        }

        const ai = new GoogleGenAI({ apiKey });

        const response = await ai.models.generateContent({
            model: 'gemini-2.0-flash-exp',
            contents: [
                ...history,
                { role: 'user', parts: [{ text: message }] }
            ],
            config: {
                systemInstruction: SYSTEM_INSTRUCTION,
                tools: [{ googleSearch: {} }],
            },
        });

        const text = response.text || "Oops! My brain is on beach time. Can you ask me that again? 🥥";

        const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
        const sources = groundingChunks
            ?.filter(chunk => chunk.web?.uri && chunk.web?.title)
            .map(chunk => ({
                uri: chunk.web?.uri || '',
                title: chunk.web?.title || ''
            }));

        return NextResponse.json({ text, sources });

    } catch (error) {
        console.error('Gemini API Error:', error);
        return NextResponse.json(
            { error: 'Whoops! Looks like a little storm cloud passed by. Try again in a sec!' },
            { status: 500 }
        );
    }
}
