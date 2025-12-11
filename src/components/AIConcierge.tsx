'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, X, Sparkles, MessageCircle } from 'lucide-react';
import { ChatMessage, ConciergeState } from '@/lib/types';

const AIConcierge: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'model',
      text: "Hi! I'm Sunny! ☀️\nPlanning a trip? Ask me anything!"
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [state, setState] = useState<ConciergeState>(ConciergeState.IDLE);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const handleSend = async () => {
    if (!inputValue.trim() || state !== ConciergeState.IDLE) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      text: inputValue
    };

    setMessages(prev => [...prev, userMsg]);
    setInputValue('');
    setState(ConciergeState.THINKING);

    try {
      // Prepare history for API
      const history = messages.map(m => ({
        role: m.role,
        parts: [{ text: m.text }]
      }));

      const response = await fetch('/api/concierge', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: userMsg.text,
          history: history
        }),
      });

      if (!response.ok) {
        throw new Error('API request failed');
      }

      const { text, sources } = await response.json();

      const modelMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: text,
        groundingSources: sources
      };

      setMessages(prev => [...prev, modelMsg]);
    } catch (error) {
      setMessages(prev => [...prev, {
        id: Date.now().toString(),
        role: 'model',
        text: "Oops! A seagull stole my wifi. Can you try that again? 🐦",
        isError: true
      }]);
    } finally {
      setState(ConciergeState.IDLE);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end pointer-events-none">
      {/* Chat Window */}
      <div
        className={`pointer-events-auto bg-white w-[350px] md:w-[400px] h-[500px] rounded-3xl shadow-2xl border border-sand-200 overflow-hidden flex flex-col transition-all duration-300 origin-bottom-right mb-4 ${isOpen ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-95 translate-y-10 pointer-events-none hidden'
          }`}
      >
        {/* Header */}
        <div className="bg-ocean-500 p-4 flex justify-between items-center text-white">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
              <Bot size={18} className="text-white" />
            </div>
            <div>
              <h3 className="font-serif font-bold leading-none">Sunny AI</h3>
              <span className="text-[10px] font-bold opacity-80 uppercase tracking-wider">Concierge</span>
            </div>
          </div>
          <button onClick={() => setIsOpen(false)} className="hover:bg-white/20 p-1 rounded-full transition-colors">
            <X size={20} />
          </button>
        </div>

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-sand-50/50 scrollbar-hide">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`max-w-[85%] rounded-2xl p-3 text-sm font-medium leading-relaxed shadow-sm ${msg.role === 'user'
                ? 'bg-ocean-600 text-white rounded-br-sm'
                : 'bg-white text-slate-700 border border-sand-100 rounded-bl-sm'
                }`}>
                {msg.text}

                {msg.groundingSources && msg.groundingSources.length > 0 && (
                  <div className={`mt-2 pt-2 border-t border-dashed ${msg.role === 'user' ? 'border-white/20' : 'border-slate-200'}`}>
                    <div className="flex items-center gap-1 mb-1">
                      <Sparkles size={10} className={msg.role === 'user' ? 'text-white/60' : 'text-ocean-400'} />
                      <span className="text-[9px] uppercase font-bold opacity-70">Sources</span>
                    </div>
                    {msg.groundingSources.map((source, idx) => (
                      <a
                        key={idx}
                        href={source.uri}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`block text-[10px] truncate hover:underline ${msg.role === 'user' ? 'text-white/90' : 'text-ocean-600'}`}
                      >
                        {source.title}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}

          {state === ConciergeState.THINKING && (
            <div className="flex justify-start">
              <div className="bg-white border border-sand-100 p-3 rounded-2xl rounded-bl-none shadow-sm flex space-x-1">
                <div className="w-1.5 h-1.5 bg-ocean-400 rounded-full animate-bounce"></div>
                <div className="w-1.5 h-1.5 bg-ocean-400 rounded-full animate-bounce delay-75"></div>
                <div className="w-1.5 h-1.5 bg-ocean-400 rounded-full animate-bounce delay-150"></div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="p-3 bg-white border-t border-sand-100">
          <div className="relative flex items-center bg-sand-50 rounded-full border border-sand-200 focus-within:border-ocean-300 focus-within:ring-1 focus-within:ring-ocean-200 transition-all">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask Sunny..."
              className="w-full bg-transparent border-none px-4 py-2.5 text-sm focus:outline-none text-slate-700 placeholder:text-slate-400 font-medium"
              disabled={state !== ConciergeState.IDLE}
            />
            <button
              onClick={handleSend}
              disabled={!inputValue.trim() || state !== ConciergeState.IDLE}
              className="p-1.5 mr-1.5 bg-ocean-500 text-white rounded-full hover:bg-ocean-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <Send size={16} />
            </button>
          </div>
          <div className="text-center mt-1">
            <span className="text-[9px] text-slate-400">Powered by Gemini AI</span>
          </div>
        </div>
      </div>

      {/* Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="pointer-events-auto w-14 h-14 bg-ocean-500 hover:bg-ocean-600 text-white rounded-full shadow-lg shadow-ocean-500/30 flex items-center justify-center transition-all duration-300 hover:scale-110 active:scale-95 group relative"
      >
        {isOpen ? (
          <X size={28} />
        ) : (
          <>
            <MessageCircle size={28} className="group-hover:rotate-12 transition-transform" />
            <span className="absolute top-0 right-0 w-3 h-3 bg-red-500 border-2 border-white rounded-full"></span>
          </>
        )}
      </button>
    </div>
  );
};

export default AIConcierge;