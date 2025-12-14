"use client";

import React, { useState, useRef, useEffect, KeyboardEvent } from "react";
import { useButlerStore } from "@/store/use-butler-store";

export function AiChatWindow() {
    const [isOpen, setIsOpen] = useState(false);
    const [inputValue, setInputValue] = useState("");
    const { messages, isTyping, addMessage, setTyping } = useButlerStore();
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        if (isOpen) {
            scrollToBottom();
        }
    }, [messages, isOpen, isTyping]);

    // Add welcome message on first open
    useEffect(() => {
        if (isOpen && messages.length === 0) {
            addMessage({
                role: "assistant",
                content:
                    "Good day. I am the AI Concierge. How may I assist you today?",
            });
        }
    }, [isOpen, messages.length, addMessage]);

    const handleSend = async () => {
        if (!inputValue.trim() || isTyping) return;

        const userMessage = inputValue.trim();
        addMessage({
            role: "user",
            content: userMessage,
        });

        setInputValue("");
        setTyping(true);

        try {
            // Prepare history for API
            const history = messages.map((m) => ({
                role: m.role === "assistant" ? "model" : "user",
                parts: [{ text: m.content }],
            }));

            const response = await fetch("/api/chat", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    message: userMessage,
                    history: history,
                }),
            });

            if (!response.ok) {
                throw new Error("API request failed");
            }

            const { message: responseText } = await response.json();

            addMessage({
                role: "assistant",
                content: responseText,
            });
        } catch (error) {
            console.error("Chat error:", error);
            addMessage({
                role: "assistant",
                content:
                    "I apologize, but I am having trouble connecting at the moment.",
            });
        } finally {
            setTyping(false);
        }
    };

    const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "Enter") {
            handleSend();
        }
    };

    return (
        <>
            {/* Chat Toggle Button */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="fixed bottom-6 right-6 w-16 h-16 rounded-full shadow-2xl flex items-center justify-center transition-all duration-300 hover:scale-110 z-50 bg-gradient-to-br from-[#5A4A3A] to-[#8B7355]"
                aria-label="Toggle chat window"
            >
                {isOpen ? (
                    <svg
                        className="w-6 h-6 text-white"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M6 18L18 6M6 6l12 12"
                        />
                    </svg>
                ) : (
                    <svg
                        className="w-6 h-6 text-white"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"
                        />
                    </svg>
                )}
            </button>

            {/* Chat Window Modal */}
            {isOpen && (
                <div className="fixed bottom-24 right-6 w-96 h-[600px] bg-[#F5F2ED] rounded-2xl shadow-2xl flex flex-col overflow-hidden z-50 transition-all duration-300 font-sans">
                    {/* Header */}
                    <div className="p-6 text-white bg-gradient-to-br from-[#5A4A3A] to-[#8B7355]">
                        <div className="flex items-center justify-between m-2">
                            <div className="flex items-center space-x-3">
                                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                                    <svg
                                        className="w-6 h-6"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"
                                        />
                                    </svg>
                                </div>
                                <div>
                                    <h3 className="font-semibold text-lg font-display">
                                        Sandy Beach Concierge
                                    </h3>
                                    <p className="text-xs text-white/80 font-sans">
                                        Always here to help
                                    </p>
                                </div>
                            </div>
                            <button
                                onClick={() => setIsOpen(false)}
                                className="hover:bg-white/10 rounded-full p-2 transition-colors"
                                aria-label="Close chat"
                            >
                                <svg
                                    className="w-5 h-5"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M6 18L18 6M6 6l12 12"
                                    />
                                </svg>
                            </button>
                        </div>
                    </div>

                    {/* Messages Container */}
                    <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-[#F8F9FA] m-2">
                        {messages.map((message) => (
                            <div
                                key={message.id}
                                className={`flex ${message.role === "user" ? "justify-end" : "justify-start"
                                    }`}
                            >
                                <div
                                    className={`max-w-[75%] rounded-2xl p-4 font-sans ${message.role === "user"
                                        ? "bg-[#5A4A3A] text-white rounded-br-none shadow-md"
                                        : "bg-white text-[#5A4A3A] rounded-bl-none shadow-sm"
                                        }`}
                                >
                                    <p className="text-sm m-2 leading-relaxed">
                                        {message.content}
                                    </p>
                                    <p
                                        className={`text-xs m-2 mt-2 ${message.role === "user"
                                            ? "text-white/70"
                                            : "text-gray-500"
                                            }`}
                                    >
                                        {new Date(message.timestamp).toLocaleTimeString([], {
                                            hour: "2-digit",
                                            minute: "2-digit",
                                        })}
                                    </p>
                                </div>
                            </div>
                        ))}
                        {isTyping && (
                            <div className="flex justify-start">
                                <div className="bg-white text-[#5A4A3A] rounded-2xl rounded-bl-none shadow-sm p-4">
                                    <div className="flex space-x-2">
                                        <div className="w-2 h-2 bg-[#5A4A3A]/50 rounded-full animate-bounce"></div>
                                        <div className="w-2 h-2 bg-[#5A4A3A]/50 rounded-full animate-bounce delay-75"></div>
                                        <div className="w-2 h-2 bg-[#5A4A3A]/50 rounded-full animate-bounce delay-150"></div>
                                    </div>
                                </div>
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>

                    {/* Input Area */}
                    <div className="p-4 border-t border-gray-200 bg-[#F5F2ED] m-2">
                        <div className="flex items-center space-x-2 mt-2">
                            <input
                                type="text"
                                value={inputValue}
                                onChange={(e) => setInputValue(e.target.value)}
                                onKeyDown={handleKeyDown}
                                placeholder="Type your message..."
                                className="flex-1 rounded-full border border-gray-200 bg-white text-[#5A4A3A] font-sans focus:outline-none focus:ring-2 focus:ring-[#5A4A3A]/20 focus:border-[#5A4A3A] transition-all"
                                disabled={isTyping}
                                style={{
                                    height: "45px",
                                    fontSize: "16px",
                                    paddingLeft: "20px",
                                    paddingRight: "20px",
                                }}
                            />
                            <button
                                onClick={handleSend}
                                disabled={!inputValue.trim() || isTyping}
                                className="w-12 h-12 rounded-full flex items-center justify-center shadow-md hover:shadow-lg transition-all hover:scale-105 bg-gradient-to-br from-[#5A4A3A] to-[#8B7355] disabled:opacity-50 disabled:cursor-not-allowed"
                                aria-label="Send message"
                            >
                                <svg
                                    className="w-5 h-5 text-white"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                                    />
                                </svg>
                            </button>
                        </div>
                        <p className="text-xs text-center mt-3 text-gray-400 font-sans">
                            Powered by CoffeeCoding.co • Available 24/7
                        </p>
                    </div>
                </div>
            )}
        </>
    );
}
