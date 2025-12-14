import { create } from 'zustand';

export interface Message {
    id: string;
    role: 'user' | 'assistant';
    content: string;
    timestamp: Date;
}

interface ButlerState {
    messages: Message[];
    isTyping: boolean;
    addMessage: (message: Omit<Message, 'id' | 'timestamp'>) => void;
    setTyping: (isTyping: boolean) => void;
    clearMessages: () => void;
}

export const useButlerStore = create<ButlerState>((set) => ({
    messages: [],
    isTyping: false,
    addMessage: (message) =>
        set((state) => ({
            messages: [
                ...state.messages,
                {
                    ...message,
                    id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
                    timestamp: new Date(),
                },
            ],
        })),
    setTyping: (isTyping) => set({ isTyping }),
    clearMessages: () => set({ messages: [] }),
}));
