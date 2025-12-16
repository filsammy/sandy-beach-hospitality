import { NextRequest, NextResponse } from 'next/server';
import { generateButlerResponse, getAIStatus } from '@/lib/ai-service';

export async function POST(req: NextRequest) {
    try {
        const { message, history = [] } = await req.json();

        if (!message || typeof message !== 'string') {
            return NextResponse.json(
                { error: 'Message is required' },
                { status: 400 }
            );
        }

        // Call the hybrid AI service (automatically selects Ollama or Gemini)
        const result = await generateButlerResponse(message, history);

        if (result.error) {
            console.error('Butler response error:', result.error);
        }

        return NextResponse.json({
            message: result.text,
            provider: result.provider,
            intent: result.analysis?.intent
        });
    } catch (error) {
        console.error('Chat API error:', error);
        return NextResponse.json(
            { error: { code: 'CHAT_ERROR', message: 'Unable to process your request' } },
            { status: 500 }
        );
    }
}

// Health check endpoint - shows current AI configuration from .env
export async function GET() {
    try {
        const status = await getAIStatus();
        return NextResponse.json(status);
    } catch (_error) {
        return NextResponse.json(
            { error: 'Unable to check AI status' },
            { status: 500 }
        );
    }
}
