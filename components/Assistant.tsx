
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useState, useRef, useEffect } from 'react';
import { ChatMessage } from '../types';
import { sendMessageToGemini } from '../services/geminiService';

const Assistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: 'Hello. I am the Build Doctors virtual consultant. How can I help diagnose your property needs today?', timestamp: Date.now() }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isThinking, setIsThinking] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isOpen, isThinking]);

  const handleSend = async () => {
    if (!inputValue.trim()) return;

    const userMsg: ChatMessage = { role: 'user', text: inputValue, timestamp: Date.now() };
    setMessages(prev => [...prev, userMsg]);
    setInputValue('');
    setIsThinking(true);

    try {
      const history = messages.map(m => ({ role: m.role, text: m.text }));
      const responseText = await sendMessageToGemini(history, userMsg.text);
      
      const aiMsg: ChatMessage = { role: 'model', text: responseText, timestamp: Date.now() };
      setMessages(prev => [...prev, aiMsg]);
    } catch (error) {
      const errorMsg: ChatMessage = { role: 'model', text: "I'm having trouble connecting to the diagnostic server. Please try again later.", timestamp: Date.now() };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setIsThinking(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  // App Icon: House outline with medical heart/pulse center
  const AppIcon = () => (
    <div className="w-full h-full bg-[#0F1115] flex items-center justify-center overflow-hidden">
        <svg viewBox="0 0 100 100" className="w-2/3 h-2/3">
           {/* House Outline */}
           <path d="M50 15 L15 45 L25 45 L25 85 L75 85 L75 45 L85 45 L50 15 Z" fill="none" stroke="white" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
           {/* Heart/Medical Pulse */}
           <path d="M30 60 H 42 L 50 40 L 58 80 L 66 60 H 78" stroke="#06B6D4" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" className="pulse-glow" />
        </svg>
    </div>
  );

  return (
    <div className="fixed bottom-8 right-8 z-50 flex flex-col items-end font-sans">
      {isOpen && (
        <div className="bg-[#0F1115] rounded-lg shadow-2xl shadow-[#06B6D4]/20 w-[90vw] sm:w-[380px] h-[550px] mb-6 flex flex-col overflow-hidden border border-gray-800 animate-fade-in-up">
          
          {/* Header */}
          <div className="bg-[#13161C] p-4 border-b border-gray-800 flex items-center gap-3">
            <div className="w-8 h-8 bg-[#06B6D4]/10 rounded-full flex items-center justify-center border border-[#06B6D4]/20">
               <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="#06B6D4" className="w-5 h-5">
                 <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
               </svg>
            </div>
            <div>
               <h3 className="text-white font-serif tracking-wide text-sm">Project Consultant</h3>
               <span className="text-[10px] uppercase text-[#06B6D4] tracking-widest flex items-center gap-1">
                 <span className="w-1.5 h-1.5 bg-[#06B6D4] rounded-full animate-pulse"></span>
                 Online
               </span>
            </div>
            <button onClick={() => setIsOpen(false)} className="ml-auto text-gray-500 hover:text-white">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-[#0F1115] scrollbar-thin scrollbar-thumb-gray-800" ref={scrollRef}>
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`
                  max-w-[85%] p-3 rounded-lg text-sm leading-relaxed
                  ${msg.role === 'user' 
                    ? 'bg-[#06B6D4] text-[#0F1115] font-medium rounded-br-none' 
                    : 'bg-[#1E293B] text-gray-200 border border-gray-700 rounded-bl-none'}
                `}>
                  {msg.text}
                </div>
              </div>
            ))}
            {isThinking && (
              <div className="flex justify-start">
                <div className="bg-[#1E293B] p-3 rounded-lg rounded-bl-none border border-gray-700 flex gap-1">
                  <span className="w-1.5 h-1.5 bg-gray-500 rounded-full animate-bounce"></span>
                  <span className="w-1.5 h-1.5 bg-gray-500 rounded-full animate-bounce delay-100"></span>
                  <span className="w-1.5 h-1.5 bg-gray-500 rounded-full animate-bounce delay-200"></span>
                </div>
              </div>
            )}
          </div>

          {/* Input */}
          <div className="p-4 bg-[#13161C] border-t border-gray-800">
             <div className="relative">
               <input 
                 type="text" 
                 value={inputValue}
                 onChange={(e) => setInputValue(e.target.value)}
                 onKeyDown={handleKeyPress}
                 placeholder="Ask about pricing, damage, or scheduling..."
                 className="w-full bg-[#0F1115] border border-gray-700 rounded text-sm p-3 pr-10 text-white focus:border-[#06B6D4] focus:outline-none transition-colors placeholder-gray-600"
               />
               <button 
                 onClick={handleSend}
                 disabled={!inputValue.trim() || isThinking}
                 className="absolute right-2 top-1/2 -translate-y-1/2 text-[#06B6D4] hover:text-white disabled:opacity-30 transition-colors"
               >
                 <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                   <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
                 </svg>
               </button>
             </div>
             <div className="text-[10px] text-center text-gray-600 mt-2">
               Build Doctors AI can make mistakes. Verify important info.
             </div>
          </div>

        </div>
      )}

      {/* Trigger Button */}
      <button
        id="assistant-trigger"
        onClick={() => setIsOpen(!isOpen)}
        className={`
          w-16 h-16 rounded-2xl shadow-[0_0_20px_rgba(6,182,212,0.3)] flex items-center justify-center transition-all duration-300 hover:scale-105 active:scale-95 overflow-hidden border border-[#06B6D4]/30 bg-[#0F1115] z-50
        `}
      >
         {isOpen ? (
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="white" className="w-6 h-6">
               <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
         ) : (
           <AppIcon /> 
         )}
      </button>
    </div>
  );
};

export default Assistant;
