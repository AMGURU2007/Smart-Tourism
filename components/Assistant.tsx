
import React, { useState, useRef, useEffect } from 'react';
import { ChatMessage } from '../types';
import { chatWithAssistant } from '../services/geminiService';

interface AssistantProps {
  currentLang: 'en' | 'hi' | 'ta';
}

const Assistant: React.FC<AssistantProps> = ({ currentLang }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([]);

  useEffect(() => {
    const welcomeMessages: Record<string, string> = {
      en: "Namaste! I am the National Tourism Intelligence AI. How can I assist you with your journey today?",
      hi: "नमस्ते! मैं राष्ट्रीय पर्यटन खुफिया एआई हूं। मैं आज आपकी यात्रा में आपकी कैसे मदद कर सकता हूं?",
      ta: "வணக்கம்! நான் தேசிய சுற்றுலா நுண்ணறிவு AI. உங்கள் பயணத்தில் இன்று நான் உங்களுக்கு எவ்வாறு உதவ முடியும்?"
    };
    setMessages([{ role: 'model', text: welcomeMessages[currentLang], timestamp: new Date() }]);
  }, [currentLang]);

  const handleSend = async () => {
    if (!input.trim()) return;
    const userMsg: ChatMessage = { role: 'user', text: input, timestamp: new Date() };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    const response = await chatWithAssistant(`${input} (Please reply in ${currentLang})`, messages.map(m => ({ role: m.role, text: m.text })));
    setMessages(prev => [...prev, { role: 'model', text: response, timestamp: new Date() }]);
  };

  return (
    <div className="fixed bottom-10 right-10 z-50">
      {isOpen ? (
        <div className="w-[400px] h-[650px] bg-white rounded-[40px] shadow-2xl flex flex-col border border-slate-100 overflow-hidden animate-slide-up">
          <div className="bg-slate-900 p-8 flex justify-between items-center">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-orange-500 rounded-xl flex items-center justify-center text-white"><i className="fa-solid fa-robot"></i></div>
              <div>
                <h3 className="text-white font-bold text-sm tracking-wide">Bharat AI Node</h3>
                <span className="text-emerald-400 text-[9px] font-black uppercase tracking-widest">Secure Multilingual Link</span>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-slate-500 hover:text-white"><i className="fa-solid fa-xmark"></i></button>
          </div>
          <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-slate-50">
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] p-4 rounded-3xl text-sm leading-relaxed ${msg.role === 'user' ? 'bg-orange-500 text-white rounded-tr-none' : 'bg-white text-slate-700 rounded-tl-none border border-slate-100 shadow-sm'}`}>
                  {msg.text}
                </div>
              </div>
            ))}
          </div>
          <div className="p-6 bg-white border-t border-slate-50">
            <div className="flex gap-2 items-center bg-slate-100 rounded-2xl px-5 py-3">
              <input value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && handleSend()} placeholder="Ask something..." className="flex-1 bg-transparent border-none outline-none text-sm font-medium" />
              <button onClick={handleSend} className="text-orange-500"><i className="fa-solid fa-paper-plane"></i></button>
            </div>
          </div>
        </div>
      ) : (
        <button onClick={() => setIsOpen(true)} className="w-16 h-16 bg-slate-900 text-white rounded-full shadow-2xl flex items-center justify-center text-xl hover:scale-110 active:scale-95 transition-all"><i className="fa-solid fa-wand-magic-sparkles"></i></button>
      )}
    </div>
  );
};

export default Assistant;
