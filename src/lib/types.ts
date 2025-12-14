export interface Property {
    id: string;
    name: string;
    location: string;
    description: string;
    imageUrl: string;
    priceStart: number;
    features: string[];
}

export interface Dining {
    name: string;
    location: string;
    description: string;
    imageUrl: string;
    link?: string;
}

export interface PressFeature {
    title: string;
    source: string;
    image: string;
    url?: string;
}

export interface ChatMessage {
    id: string;
    role: 'user' | 'model';
    text: string;
    isError?: boolean;
    groundingSources?: {
        uri: string;
        title: string;
    }[];
}

export enum ConciergeState {
    IDLE = 'IDLE',
    THINKING = 'THINKING',
    RESPONDING = 'RESPONDING',
}
