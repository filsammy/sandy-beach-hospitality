import knowledgeBase from './knowledge-base.json';

export interface SearchResult {
    category: string;
    content: string;
    relevance: number;
}

export interface QueryAnalysis {
    intent: 'booking' | 'suite' | 'dining' | 'spa' | 'experience' | 'amenity' | 'faq' | 'general' | 'contact';
    entities: string[];
    isComplex: boolean;
    requiresSearch: boolean;
}

// Keywords for intent classification
const INTENT_KEYWORDS: Record<QueryAnalysis['intent'], string[]> = {
    booking: ['book', 'reserve', 'reservation', 'availability', 'dates', 'stay', 'request', 'price', 'cost', 'rate', 'deposit', 'payment', 'cancel', 'cancellation'],
    suite: ['suite', 'room', 'bed', 'accommodation', 'ocean view', 'garden', 'villa', 'presidential', 'balcony', 'terrace', 'size', 'amenities'],
    dining: ['restaurant', 'dining', 'food', 'breakfast', 'lunch', 'dinner', 'eat', 'cuisine', 'menu', 'bar', 'cocktail', 'verandah', 'azure'],
    spa: ['spa', 'massage', 'treatment', 'wellness', 'facial', 'hilot', 'relax', 'stillness'],
    experience: ['experience', 'activity', 'activities', 'yoga', 'sailing', 'island', 'hopping', 'cooking', 'class', 'sunset', 'private', 'beach dinner'],
    amenity: ['pool', 'fitness', 'gym', 'beach', 'wifi', 'internet', 'facility', 'facilities', 'concierge'],
    faq: ['how', 'what', 'when', 'where', 'why', 'can i', 'do you', 'is there', 'policy', 'policies'],
    contact: ['contact', 'email', 'phone', 'address', 'location', 'reach', 'call'],
    general: ['hello', 'hi', 'hey', 'thanks', 'thank', 'bye', 'goodbye', 'help', 'strand', 'about', 'tell me']
};

// Complexity indicators - queries with these need Gemini
const COMPLEXITY_INDICATORS = [
    'compare', 'recommend', 'suggest', 'best', 'which', 'should i',
    'difference', 'versus', 'vs', 'better', 'perfect', 'ideal',
    'planning', 'itinerary', 'customize', 'personalize',
    'special', 'anniversary', 'birthday', 'honeymoon', 'proposal',
    'multiple', 'combination', 'package'
];

/**
 * Analyze query to determine intent and complexity
 */
export function analyzeQuery(query: string): QueryAnalysis {
    const lowerQuery = query.toLowerCase();
    const words = lowerQuery.split(/\s+/);

    // Determine intent
    let detectedIntent: QueryAnalysis['intent'] = 'general';
    let maxScore = 0;

    for (const [intent, keywords] of Object.entries(INTENT_KEYWORDS)) {
        const score = keywords.filter(kw => lowerQuery.includes(kw)).length;
        if (score > maxScore) {
            maxScore = score;
            detectedIntent = intent as QueryAnalysis['intent'];
        }
    }

    // Extract entities (suite names, experience names, etc.)
    const entities: string[] = [];

    // Check for suite names
    knowledgeBase.suites.forEach(suite => {
        if (lowerQuery.includes(suite.name.toLowerCase())) {
            entities.push(suite.name);
        }
    });

    // Check for dining venues
    knowledgeBase.dining.forEach(venue => {
        if (lowerQuery.includes(venue.name.toLowerCase())) {
            entities.push(venue.name);
        }
    });

    // Check for experiences
    knowledgeBase.experiences.forEach(exp => {
        if (lowerQuery.includes(exp.name.toLowerCase())) {
            entities.push(exp.name);
        }
    });

    // Determine complexity
    const isComplex = COMPLEXITY_INDICATORS.some(indicator => lowerQuery.includes(indicator)) ||
        words.length > 15 ||
        entities.length > 1 ||
        (lowerQuery.includes('?') && words.length > 8);

    // Determine if search is needed
    const requiresSearch = detectedIntent !== 'general' || entities.length > 0;

    return {
        intent: detectedIntent,
        entities,
        isComplex,
        requiresSearch
    };
}

/**
 * Search knowledge base for relevant information
 */
export function searchKnowledgeBase(query: string, analysis: QueryAnalysis): SearchResult[] {
    const results: SearchResult[] = [];
    const lowerQuery = query.toLowerCase();

    // Search based on intent
    switch (analysis.intent) {
        case 'suite':
            knowledgeBase.suites.forEach(suite => {
                if (lowerQuery.includes(suite.name.toLowerCase()) ||
                    suite.amenities.some(a => lowerQuery.includes(a.toLowerCase()))) {
                    results.push({
                        category: 'Suite',
                        content: `${suite.name}: ${suite.description} Size: ${suite.size}, Max guests: ${suite.maxGuests}. Amenities: ${suite.amenities.join(', ')}. ${suite.priceRange}. ${suite.highlights}`,
                        relevance: 1.0
                    });
                }
            });
            // If no specific match, include all suites
            if (results.length === 0) {
                knowledgeBase.suites.forEach(suite => {
                    results.push({
                        category: 'Suite',
                        content: `${suite.name}: ${suite.description} ${suite.priceRange}`,
                        relevance: 0.8
                    });
                });
            }
            break;

        case 'dining':
            knowledgeBase.dining.forEach(venue => {
                results.push({
                    category: 'Dining',
                    content: `${venue.name} (${venue.cuisine}): ${venue.description} Hours: ${venue.hours}. Dress code: ${venue.dressCode}.`,
                    relevance: 0.9
                });
            });
            break;

        case 'spa':
            results.push({
                category: 'Spa',
                content: `${knowledgeBase.spa.name}: ${knowledgeBase.spa.description} Hours: ${knowledgeBase.spa.hours}. Facilities: ${knowledgeBase.spa.facilities.join(', ')}.`,
                relevance: 1.0
            });
            knowledgeBase.spa.treatments.forEach(treatment => {
                results.push({
                    category: 'Spa Treatment',
                    content: `${treatment.name} (${treatment.duration}): ${treatment.description} Price: ${treatment.price}`,
                    relevance: 0.8
                });
            });
            break;

        case 'experience':
            knowledgeBase.experiences.forEach(exp => {
                if (lowerQuery.includes(exp.name.toLowerCase()) ||
                    exp.description.toLowerCase().includes(lowerQuery.split(' ').slice(0, 3).join(' '))) {
                    results.push({
                        category: 'Experience',
                        content: `${exp.name}: ${exp.description} Schedule: ${exp.schedule}. Duration: ${exp.duration}. Price: ${exp.price}`,
                        relevance: 1.0
                    });
                }
            });
            // If no specific match, include all experiences
            if (results.length === 0) {
                knowledgeBase.experiences.forEach(exp => {
                    results.push({
                        category: 'Experience',
                        content: `${exp.name}: ${exp.description} Price: ${exp.price}`,
                        relevance: 0.7
                    });
                });
            }
            break;

        case 'amenity':
            Object.entries(knowledgeBase.amenities).forEach(([key, amenity]) => {
                const amenityData = amenity as { description: string; hours?: string; features?: string[]; services?: string[] };
                results.push({
                    category: 'Amenity',
                    content: `${key.charAt(0).toUpperCase() + key.slice(1)}: ${amenityData.description}${amenityData.hours ? ` Hours: ${amenityData.hours}` : ''}. Features: ${amenityData.features?.join(', ') || amenityData.services?.join(', ') || ''}`,
                    relevance: 0.8
                });
            });
            break;

        case 'booking':
            results.push({
                category: 'Booking',
                content: `Booking Process: ${knowledgeBase.booking.description} Required information: ${knowledgeBase.booking.requiredInfo.join(', ')}. Deposit: ${knowledgeBase.booking.deposit}`,
                relevance: 1.0
            });
            // Include relevant policies
            results.push({
                category: 'Policy',
                content: `Cancellation: ${knowledgeBase.resort.policies.cancellation} Check-in: ${knowledgeBase.resort.checkIn}, Check-out: ${knowledgeBase.resort.checkOut}`,
                relevance: 0.8
            });
            break;

        case 'contact':
            results.push({
                category: 'Contact',
                content: `Contact The Strand: Email: ${knowledgeBase.resort.contact.email}, Phone: ${knowledgeBase.resort.contact.phone}, Address: ${knowledgeBase.resort.contact.address}`,
                relevance: 1.0
            });
            break;

        case 'faq':
            // Search FAQs
            knowledgeBase.faq.forEach(faq => {
                const questionWords = faq.question.toLowerCase().split(' ');
                const queryWords = lowerQuery.split(' ');
                const matchCount = queryWords.filter(w => questionWords.includes(w)).length;
                if (matchCount >= 2) {
                    results.push({
                        category: 'FAQ',
                        content: `Q: ${faq.question}\nA: ${faq.answer}`,
                        relevance: matchCount / queryWords.length
                    });
                }
            });
            break;

        case 'general':
            results.push({
                category: 'Resort',
                content: `${knowledgeBase.resort.name}: ${knowledgeBase.resort.description} Location: ${knowledgeBase.resort.location}. "${knowledgeBase.resort.tagline}"`,
                relevance: 0.6
            });
            break;
    }

    // Sort by relevance
    return results.sort((a, b) => b.relevance - a.relevance).slice(0, 5);
}

/**
 * Format search results as context for AI
 */
export function formatContextForAI(results: SearchResult[]): string {
    if (results.length === 0) return '';

    let context = '\n\nRELEVANT INFORMATION FROM THE STRAND:\n';
    results.forEach(result => {
        context += `[${result.category}] ${result.content}\n`;
    });

    return context;
}

/**
 * Get quick response for simple queries (used by Ollama)
 */
export function getQuickResponse(query: string, analysis: QueryAnalysis): string | null {
    const lowerQuery = query.toLowerCase();

    // Handle greetings
    if (['hello', 'hi', 'hey', 'good morning', 'good afternoon', 'good evening'].some(g => lowerQuery.startsWith(g))) {
        return "Good day. I am Sunny, your AI assistant at The Strand. How may I assist you today?";
    }

    // Handle thanks
    if (['thank', 'thanks'].some(t => lowerQuery.includes(t))) {
        return "It is my pleasure to assist. Is there anything else I may help you with?";
    }

    // Handle goodbye
    if (['bye', 'goodbye', 'see you'].some(b => lowerQuery.includes(b))) {
        return "Thank you for your interest in The Strand. We look forward to welcoming you to our sanctuary.";
    }

    // Handle contact requests
    if (analysis.intent === 'contact') {
        return `You may reach our reservations team at ${knowledgeBase.resort.contact.email} or ${knowledgeBase.resort.contact.phone}. We are delighted to assist you.`;
    }

    // Handle check-in/out times
    if (lowerQuery.includes('check-in') || lowerQuery.includes('check in')) {
        return `Check-in at The Strand begins at ${knowledgeBase.resort.checkIn}. Early check-in may be arranged upon request, subject to availability.`;
    }

    if (lowerQuery.includes('check-out') || lowerQuery.includes('check out')) {
        return `Check-out is at ${knowledgeBase.resort.checkOut}. Late check-out may be arranged through your butler, subject to availability.`;
    }

    return null;
}

export { knowledgeBase };
