'use client';

import { useState, useRef, useEffect } from 'react';
import { X, Send, Bot, Loader2 } from 'lucide-react';

interface ChatMessage {
  role: 'ai' | 'user';
  text: string;
}

const quickPrompts = [
  'Correct: I am going to office yesterday',
  'Tell me about yourself sample answer',
  'Give me 5 daily English sentences',
  'Telugu to English: Nenu repu office ki velthanu',
];

export default function AiTutorWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'ai',
      text: 'Hi! I am KAL-KI AI English Coach. Type any sentence to fix grammar, translate from Telugu/Hindi, or practice interview answers!',
    },
  ]);

  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading, open]);

  const sendMessage = async (textToSend?: string) => {
    const query = (textToSend ?? input).trim();
    if (!query || loading) return;

    setMessages((prev) => [...prev, { role: 'user', text: query }]);
    setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/ai-tutor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: query }),
      });
      const data = await res.json();
      setMessages((prev) => [
        ...prev,
        {
          role: 'ai',
          text: data.reply || 'Keep practicing! Book a free demo with Sitaram Sir.',
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: 'ai',
          text: 'Network error. Please try again or tap the WhatsApp button below!',
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage();
  };

  return (
    <>
      {/* Floating AI Coach Trigger (Sits neatly above WhatsApp button) */}
      {!open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open KAL-KI Free AI English Coach"
          className="fixed bottom-24 right-5 z-50 group flex items-center gap-2.5"
        >
          <span className="hidden sm:inline-flex items-center px-3.5 py-2 rounded-full bg-[#121217]/95 border border-[#d4af37]/40 text-[#f3d98b] text-xs font-semibold shadow-xl opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0 transition-all duration-300 pointer-events-none">
            Ask Free AI English Coach
          </span>
          <span className="flex flex-col h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-[#f3d98b] via-[#d4af37] to-[#b88a1e] text-[#09090b] shadow-[0_8px_28px_rgba(212,175,55,0.45)] transition-transform duration-300 group-hover:scale-110 leading-none">
            <span className="text-[10px] font-extrabold uppercase tracking-wider">Free</span>
            <span className="text-sm font-black tracking-tight mt-0.5">AI</span>
          </span>
        </button>
      )}

      {/* AI Chat Drawer */}
      {open && (
        <div className="fixed bottom-5 right-4 sm:right-6 z-[80] w-[calc(100vw-2rem)] sm:w-[390px] h-[520px] max-h-[82vh] rounded-3xl border border-[#d4af37]/40 bg-[#0d0d12]/95 backdrop-blur-xl shadow-[0_20px_60px_rgba(0,0,0,0.8)] flex flex-col overflow-hidden animate-fade-up">
          {/* Header */}
          <div className="px-5 py-4 bg-gradient-to-r from-[#1c170b] via-[#141419] to-[#0d0d12] border-b border-[#d4af37]/25 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-[#d4af37]/20 border border-[#d4af37]/40 flex items-center justify-center text-[#f3d98b]">
                <Bot className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-white leading-tight font-sans">
                  KAL-KI AI English Coach
                </h3>
                <p className="text-[11px] text-emerald-400 font-medium">
                  ● Free 24/7 Practice Assistant
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close AI Coach"
              className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-white/10 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Messages */}
          <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-3.5">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-xs sm:text-sm leading-relaxed whitespace-pre-line ${
                    msg.role === 'user'
                      ? 'bg-[#d4af37] text-[#09090b] font-medium rounded-br-sm'
                      : 'bg-white/[0.06] border border-white/10 text-zinc-200 rounded-bl-sm'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex justify-start">
                <div className="bg-white/[0.06] border border-white/10 text-[#f3d98b] rounded-2xl px-4 py-2.5 text-xs inline-flex items-center gap-2">
                  <Loader2 className="w-4 h-4 animate-spin" /> Thinking...
                </div>
              </div>
            )}

            {/* Quick Starter Chips */}
            {messages.length === 1 && !loading && (
              <div className="pt-2 space-y-2">
                <p className="text-[11px] text-zinc-500 font-semibold uppercase tracking-wider">
                  Try asking:
                </p>
                <div className="flex flex-wrap gap-2">
                  {quickPrompts.map((prompt, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => sendMessage(prompt)}
                      className="text-left text-[11px] px-3 py-1.5 rounded-full bg-[#d4af37]/10 border border-[#d4af37]/30 text-[#f3d98b] hover:bg-[#d4af37]/20 transition-colors"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Input Box */}
          <form
            onSubmit={handleSubmit}
            className="p-3 border-t border-white/10 bg-[#09090b] flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type a sentence or question..."
              className="flex-1 px-4 py-2.5 rounded-full bg-[#14141a] border border-white/10 text-xs sm:text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-[#d4af37]"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              aria-label="Send message"
              className="w-10 h-10 rounded-full bg-[#d4af37] text-[#09090b] flex items-center justify-center hover:brightness-110 disabled:opacity-40 transition-all flex-shrink-0"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </>
  );
}