import React, { useState, useRef, useEffect } from 'react';
import { Send, User, Bot, Sparkles, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../../lib/utils';
import { askTutor } from '../../services/gemini';

interface Message {
  id: string;
  role: 'user' | 'bot';
  content: string;
  timestamp: Date;
}

export default function AITutor() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'bot',
      content: "Namaskara! I am Akshara Deepa, your personal tutor. You can ask me anything about Science, Mathematics, or Social Studies. How can I help you today?",
      timestamp: new Date(),
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    const response = await askTutor(input);

    const botMessage: Message = {
      id: (Date.now() + 1).toString(),
      role: 'bot',
      content: response,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, botMessage]);
    setIsLoading(false);
  };

  return (
    <div className="h-[calc(100vh-12rem)] flex flex-col max-w-4xl mx-auto bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
      {/* AI Header */}
      <div className="bg-white p-6 border-b border-slate-100 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-amber-500 rounded-lg flex items-center justify-center shadow-inner">
            <Bot className="text-white w-7 h-7" />
          </div>
          <div>
            <h3 className="text-slate-800 font-black text-lg leading-none tracking-tight">Akshara AI Tutor</h3>
            <div className="flex items-center gap-1.5 mt-1.5">
              <div className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-pulse shadow-sm shadow-emerald-200" />
              <span className="text-slate-400 text-xs font-bold uppercase tracking-widest">Active Mentoring</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-50 rounded-xl text-slate-400 text-[10px] font-black tracking-widest border border-slate-200 uppercase">
          <Sparkles className="w-3.5 h-3.5 text-amber-500" /> Powered by Gemini
        </div>
      </div>

      {/* Messages View */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-auto p-4 md:p-8 space-y-6 scrollbar-hide bg-slate-50/30"
      >
        <AnimatePresence initial={false}>
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={cn(
                "flex items-start gap-3",
                msg.role === 'user' ? "flex-row-reverse" : "flex-row"
              )}
            >
              {msg.role === 'bot' && (
                <div className="w-8 h-8 bg-amber-500 rounded-lg flex-shrink-0 flex items-center justify-center text-white text-[10px] font-bold shadow-md">
                  AD
                </div>
              )}
              <div className={cn(
                "max-w-[85%] px-5 py-4 shadow-sm text-sm leading-relaxed",
                msg.role === 'user' 
                  ? "bg-indigo-50 text-indigo-900 rounded-2xl rounded-tr-none border border-indigo-100" 
                  : "bg-white text-slate-800 rounded-2xl rounded-tl-none border border-slate-100"
              )}>
                {msg.content}
                <div className={cn(
                  "text-[10px] mt-2 font-bold uppercase tracking-widest",
                  msg.role === 'user' ? "text-indigo-300" : "text-slate-400"
                )}>
                  {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </div>
              </div>
            </motion.div>
          ))}
          {isLoading && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center gap-2 text-slate-400 italic text-sm ml-11"
            >
              <Loader2 className="w-4 h-4 animate-spin text-indigo-500" /> Deepa is thinking...
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Input Area */}
      <div className="p-6 bg-slate-50 border-t border-slate-100">
        <div className="relative flex items-center">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Ask your academic question..."
            className="w-full py-4 pl-5 pr-14 bg-white border border-slate-200 rounded-2xl shadow-inner outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all font-medium text-slate-700 mx-auto"
          />
          <button
            onClick={handleSend}
            disabled={!input.trim() || isLoading}
            className={cn(
              "absolute right-3 w-10 h-10 rounded-xl flex items-center justify-center transition-all",
              input.trim() && !isLoading 
                ? "bg-amber-500 text-white shadow-md hover:bg-amber-600" 
                : "bg-slate-100 text-slate-300"
            )}
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
        <p className="mt-3 text-[10px] text-center text-slate-400 uppercase tracking-widest font-black">Akshara Deepa AI can make mistakes. Verify important info.</p>
      </div>
    </div>
  );
}
