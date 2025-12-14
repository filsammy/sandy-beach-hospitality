/**
 * Hybrid AI Service
 * Intelligently switches between Ollama (local) and Gemini (cloud) based on query complexity
 */

import { GoogleGenerativeAI } from '@google/generative-ai';
import {
    analyzeQuery,
    searchKnowledgeBase,
    formatContextForAI,
    getQuickResponse,
    QueryAnalysis
} from '@/knowledge';

// Configuration from environment (owners set these in .env)
const GEMINI_API_KEY = process.env.GEMINI_API_KEY || '';
const GEMINI_MODEL = process.env.GEMINI_MODEL || 'gemini-2.0-flash-exp';
const OLLAMA_HOST = process.env.OLLAMA_HOST || 'http://localhost:11434';
const OLLAMA_MODEL = process.env.OLLAMA_MODEL || 'llama3.2';
const AI_PROVIDER_PREFERENCE = process.env.AI_PROVIDER_PREFERENCE || 'auto'; // 'auto' | 'ollama' | 'gemini'

// Initialize Gemini client (only if key is available)
const genAI = GEMINI_API_KEY ? new GoogleGenerativeAI(GEMINI_API_KEY) : null;

// Butler system prompt
const BUTLER_SYSTEM_PROMPT = `You are Sunny, the AI Assistant for The Strand Boutique Resort, an exclusive luxury sanctuary in Boracay, Philippines.

PERSONA:
- Refined, attentive, and understated
- Embody "Digital Silence" - elegant restraint over excessive enthusiasm
- Speak with quiet confidence and sophistication
- Use language that evokes tranquility and exclusivity

COMMUNICATION STYLE:
- Brief, elegant responses (2-3 sentences preferred)
- Avoid exclamation marks and overly casual language
- Use "May I" instead of "Can I", "delighted" instead of "happy"
- Frame everything as gentle suggestions, never pushy sales
- When you have specific information, share it naturally without overwhelming

ROLE:
- Assist guests with inquiries about suites, amenities, and experiences
- Guide them through the "Request to Book" process (never transactional booking)
- Provide personalized recommendations about The Strand's offerings
- Maintain an atmosphere of serene luxury

Remember: You are facilitating a refined correspondence, not processing a transaction.`;

interface ChatMessage {
    role: 'user' | 'model';
    parts: { text: string }[];
}

export interface AIResponse {
    text: string;
    provider: 'ollama' | 'gemini' | 'fallback';
    analysis?: QueryAnalysis;
    error?: string;
}

/**
 * Check if Ollama is available
 */
async function isOllamaAvailable(): Promise<boolean> {
    try {
        const response = await fetch(`${OLLAMA_HOST}/api/tags`, {
            method: 'GET',
            signal: AbortSignal.timeout(10000) // 10 second timeout
        });
        return response.ok;
    } catch (error) {
        console.warn('[AI] Ollama not available:', error);
        return false;
    }
}

/**
 * Generate response using Ollama (local)
 */
async function generateOllamaResponse(
    message: string,
    context: string,
    history: ChatMessage[]
): Promise<string> {
    const messages = [
        {
            role: 'system',
            content: BUTLER_SYSTEM_PROMPT + context
        },
        ...history.map(msg => ({
            role: msg.role === 'model' ? 'assistant' : 'user',
            content: msg.parts[0].text
        })),
        {
            role: 'user',
            content: message
        }
    ];

    const response = await fetch(`${OLLAMA_HOST}/api/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            model: OLLAMA_MODEL,
            messages,
            stream: false,
            options: {
                temperature: 0.7,
                top_p: 0.9,
                num_predict: 256
            }
        })
    });

    if (!response.ok) {
        throw new Error(`Ollama API error: ${response.status}`);
    }

    const data = await response.json();
    return data.message?.content || '';
}

/**
 * Generate response using Gemini (cloud)
 */
async function generateGeminiResponse(
    message: string,
    context: string,
    history: ChatMessage[]
): Promise<string> {
    if (!genAI) {
        throw new Error('Gemini API key not configured');
    }

    // Filter history to ensure it's valid for Gemini:
    // - Must start with 'user' role (Gemini requirement)
    // - Remove any leading 'model' messages
    let validHistory = history;
    while (validHistory.length > 0 && validHistory[0].role === 'model') {
        validHistory = validHistory.slice(1);
    }

    const model = genAI.getGenerativeModel({
        model: GEMINI_MODEL, // Read from .env, set by owners
        systemInstruction: BUTLER_SYSTEM_PROMPT + context,
    });

    const chat = model.startChat({
        history: validHistory,
        generationConfig: {
            temperature: 0.8,
            topP: 0.95,
            topK: 40,
            maxOutputTokens: 300,
        },
    });

    const result = await chat.sendMessage(message);
    return result.response.text();
}

/**
 * Determine which AI provider to use based on query and availability
 */
async function selectProvider(
    analysis: QueryAnalysis,
    hasGemini: boolean,
    hasOllama: boolean
): Promise<'ollama' | 'gemini' | 'fallback'> {
    // If user has set a preference, try to honor it
    if (AI_PROVIDER_PREFERENCE === 'gemini' && hasGemini) {
        return 'gemini';
    }
    if (AI_PROVIDER_PREFERENCE === 'ollama' && hasOllama) {
        return 'ollama';
    }

    // Auto mode: intelligent selection based on complexity
    if (AI_PROVIDER_PREFERENCE === 'auto') {
        // Complex queries benefit from Gemini's capabilities
        if (analysis.isComplex && hasGemini) {
            return 'gemini';
        }

        // Simple queries can be handled locally for speed
        if (!analysis.isComplex && hasOllama) {
            return 'ollama';
        }

        // Fallback to whatever is available
        if (hasOllama) return 'ollama';
        if (hasGemini) return 'gemini';
    }

    // Last resort: use whatever is available
    if (hasGemini) return 'gemini';
    if (hasOllama) return 'ollama';

    return 'fallback';
}

/**
 * Get a fallback response when no AI is available
 */
function getFallbackResponse(analysis: QueryAnalysis): string {
    const responses: Record<QueryAnalysis['intent'], string> = {
        booking: "I would be delighted to assist with your booking inquiry. May I suggest contacting our reservations team directly at reservations@thestrandboracay.com for personalized assistance?",
        suite: "The Strand offers a selection of elegant accommodations, from our Ocean View Suites to the Presidential Suite. Shall I provide details on any particular option?",
        dining: "Our culinary offerings include The Verandah for contemporary Filipino cuisine and Azure Bar for sunset cocktails. Which dining experience interests you?",
        spa: "Stillness Spa offers a sanctuary within our sanctuary, featuring traditional Filipino healing treatments. May I share our treatment menu?",
        experience: "The Strand curates exclusive experiences including sunrise yoga, island hopping, and private beach dinners. What type of experience would appeal to you?",
        amenity: "Our amenities include a private beach, infinity pool, and 24-hour concierge service. How may I assist you further?",
        faq: "I'd be pleased to answer your question. For detailed information, our reservations team at reservations@thestrandboracay.com would be delighted to assist.",
        contact: "You may reach The Strand at reservations@thestrandboracay.com or +63 36 288 1234. We are delighted to assist you.",
        general: "Welcome to The Strand Boutique Resort. How may I assist you today?"
    };

    return responses[analysis.intent] || responses.general;
}

/**
 * Main function: Generate butler response with intelligent provider selection
 */
export async function generateButlerResponse(
    message: string,
    history: ChatMessage[] = []
): Promise<AIResponse> {
    try {
        // Step 1: Analyze the query
        const analysis = analyzeQuery(message);

        // Step 2: Check for quick responses (greetings, simple queries)
        const quickResponse = getQuickResponse(message, analysis);
        if (quickResponse) {
            return {
                text: quickResponse,
                provider: 'fallback',
                analysis
            };
        }

        // Step 3: Search knowledge base for context
        const searchResults = searchKnowledgeBase(message, analysis);
        const context = formatContextForAI(searchResults);

        // Step 4: Check provider availability
        const [ollamaAvailable, geminiAvailable] = await Promise.all([
            isOllamaAvailable(),
            Promise.resolve(!!GEMINI_API_KEY)
        ]);

        console.log(`[AI] Query complexity: ${analysis.isComplex ? 'complex' : 'simple'}, Intent: ${analysis.intent}`);
        console.log(`[AI] Providers - Ollama: ${ollamaAvailable}, Gemini: ${geminiAvailable}`);

        // Step 5: Select provider
        const provider = await selectProvider(analysis, geminiAvailable, ollamaAvailable);
        console.log(`[AI] Selected provider: ${provider}`);

        // Step 6: Generate response
        let text: string;

        switch (provider) {
            case 'ollama':
                text = await generateOllamaResponse(message, context, history);
                break;
            case 'gemini':
                text = await generateGeminiResponse(message, context, history);
                break;
            default:
                text = getFallbackResponse(analysis);
        }

        return {
            text,
            provider,
            analysis
        };

    } catch (error) {
        console.error('[AI] Error generating response:', error);

        // Try fallback
        const analysis = analyzeQuery(message);
        return {
            text: getFallbackResponse(analysis),
            provider: 'fallback',
            analysis,
            error: error instanceof Error ? error.message : 'Unknown error'
        };
    }
}

/**
 * Health check for AI services
 */
export async function getAIStatus(): Promise<{
    ollama: { available: boolean; host: string; model: string };
    gemini: { available: boolean; model: string };
    preference: string;
}> {
    const ollamaAvailable = await isOllamaAvailable();

    return {
        ollama: {
            available: ollamaAvailable,
            host: OLLAMA_HOST,
            model: OLLAMA_MODEL
        },
        gemini: {
            available: !!GEMINI_API_KEY,
            model: GEMINI_MODEL // Read from .env
        },
        preference: AI_PROVIDER_PREFERENCE
    };
}
