"use client";
import React, { useState, useEffect, useRef } from 'react';
import { MessageSquare, X, Send, User, Truck, RefreshCcw, ShieldCheck, FileText, Maximize2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { usePathname } from 'next/navigation';
import Link from 'next/link';

const ChatAssistant = () => {
  const { user } = useAuth();
  const pathname = usePathname();
  const [isChatOpen, setIsChatOpen] = useState(false);
  const specialistImage = "/support_specialist_avatar.png";

  const [chatMessages, setChatMessages] = useState([
    { role: 'assistant', text: "Hello! I'm Zara AI, your boutique specialist. I can help you with orders, returns, or general inquiries. How can I assist you today?" }
  ]);
  const [inputValue, setInputValue] = useState("");
  const chatEndRef = useRef(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isChatOpen) scrollToBottom();
  }, [chatMessages, isChatOpen]);

  const getSmartResponse = (input) => {
    const text = input.toLowerCase();
    
    // Greeting
    if (text.includes("hi") || text.includes("hello") || text.includes("hey")) {
      return "Hello there! I'm Zara AI. I'm here to make your boutique experience seamless. What can I help with today?";
    }

    // Delivery / Shipping
    if (text.includes("delivery") || text.includes("ship") || text.includes("order") || text.includes("track")) {
      return "Standard shipping takes 5-7 business days, while Express takes 2-3 days. You can track your order using the link sent to your email, or visit our /delivery page for more info.";
    }

    // Refund / Return
    if (text.includes("refund") || text.includes("return") || text.includes("exchange")) {
      return "We offer a 30-day return policy. Items must be in original condition with tags. You can start a return journey on our /refund page.";
    }

    // Contact / Location
    if (text.includes("contact") || text.includes("email") || text.includes("phone") || text.includes("location") || text.includes("address")) {
      return "You can reach us at support@zara.st or call +1 202 555 0192. Our flagship boutique is located at 121 Elite Street, Fashion District, Paris.";
    }

    // Products / Categories
    if (text.includes("product") || text.includes("categories") || text.includes("shop") || text.includes("collection")) {
      return "We offer premium collections in Men's Fashion, Women's Fashion, Accessories, and Footwear. You can explore them all in our 'Categories' menu in the navbar!";
    }

    // Identity
    if (text.includes("who are you") || text.includes("what are you")) {
      return "I'm Zara AI, your boutique support assistant. I provide instant help for all your shopping needs.";
    }

    return "That's an interesting question! I'm still learning, but you can find detailed information on our Help Center, or I can connect you with our team if you'd like?";
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const userMessage = { role: 'user', text: inputValue };
    setChatMessages(prev => [...prev, userMessage]);
    setInputValue("");

    // Thinking State Simulation
    setTimeout(() => {
      const botResponse = getSmartResponse(inputValue);
      setChatMessages(prev => [...prev, { 
        role: 'assistant', 
        text: botResponse 
      }]);
    }, 800);
  };

  // Only show on the customer support page (/help)
  if (pathname !== '/help') return null;

  return (
    <>
      {/* FLOAT BUTTON */}
      {!isChatOpen && (
        <button 
          onClick={() => setIsChatOpen(true)} 
          className="fixed bottom-10 right-10 w-14 h-14 bg-white border border-gray-100 text-neutral-900 rounded-full shadow-[0_15px_40px_rgba(0,0,0,0.1)] hover:scale-110 active:scale-95 transition-all z-[4000] flex items-center justify-center backdrop-blur-md bg-white/80 group"
        >
          <MessageSquare size={20} strokeWidth={1.5} className="group-hover:scale-110 transition-transform" />
          <span className="absolute -top-1 -right-1 w-3 h-3 bg-neutral-900 rounded-full border-2 border-white"></span>
        </button>
      )}

      {/* CHAT WINDOW */}
      {isChatOpen && (
        <div className="fixed bottom-10 right-10 w-[90vw] sm:w-[380px] h-[600px] max-h-[85vh] bg-white shadow-[0_40px_120px_rgba(0,0,0,0.15)] rounded-[40px] z-[5000] flex flex-col border border-gray-100/50 overflow-hidden animate-in zoom-in-95 slide-in-from-bottom-10 fade-in duration-500 ease-out">
          
          {/* Header */}
          <div className="bg-white border-b border-gray-50 p-8 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full overflow-hidden border border-gray-100 shadow-sm">
                <img src={specialistImage} alt="Zara AI" className="w-full h-full object-cover" />
              </div>
              <div>
                <p className="text-xs font-black uppercase tracking-[0.2em] text-neutral-900">Zara AI</p>
                <div className="flex items-center gap-2 mt-1">
                  <span className="w-1.5 h-1.5 bg-neutral-900 rounded-full animate-pulse"></span>
                  <p className="text-[9px] text-gray-400 font-bold uppercase tracking-widest">Active Now</p>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Link 
                href="/chat" 
                className="w-10 h-10 flex items-center justify-center text-gray-300 hover:text-neutral-900 hover:bg-neutral-50 rounded-full transition-all"
                title="Expand to Full Page Concierge"
              >
                <Maximize2 size={16} strokeWidth={2} />
              </Link>
              <button 
                onClick={() => setIsChatOpen(false)} 
                className="w-10 h-10 flex items-center justify-center text-gray-300 hover:text-neutral-900 hover:bg-neutral-50 rounded-full transition-all"
              >
                <X size={20} strokeWidth={1.5} />
              </button>
            </div>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-8 space-y-6 bg-white no-scrollbar">
            {chatMessages.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`flex flex-col gap-2 max-w-[85%] ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
                  <div className="flex items-center gap-2 px-1">
                    {msg.role === 'assistant' && (
                      <div className="w-4 h-4 rounded-full overflow-hidden border border-gray-100">
                        <img src={specialistImage} alt="" className="w-full h-full object-cover" />
                      </div>
                    )}
                    <span className="text-[10px] font-medium uppercase tracking-[0.1em] text-neutral-400">
                      {msg.role === 'user' ? (user?.displayName || 'You') : 'Specialist'}
                    </span>
                    {msg.role === 'user' && (
                      user?.photoURL ? (
                        <img src={user.photoURL} alt="" className="w-4 h-4 rounded-full object-cover" referrerPolicy="no-referrer" />
                      ) : <User size={12} className="text-neutral-400" />
                    )}
                  </div>
                  <div className={`p-4 rounded-[24px] text-sm font-medium leading-relaxed ${
                    msg.role === 'user' 
                      ? 'bg-neutral-900 text-white rounded-tr-none shadow-xl shadow-neutral-100' 
                      : 'bg-neutral-50 text-neutral-800 rounded-tl-none'
                  }`}>
                    {msg.text}
                  </div>
                </div>
              </div>
            ))}
            <div ref={chatEndRef} />
          </div>

          {/* Suggestions */}
          <div className="px-8 pb-4 bg-white flex gap-2 overflow-x-auto no-scrollbar">
            {["Delivery", "Returns", "Contact"].map((label) => (
              <button 
                key={label}
                onClick={() => { setInputValue(label); }}
                className="shrink-0 px-5 py-2.5 bg-white border border-gray-100 rounded-full text-[10px] font-medium uppercase tracking-widest text-gray-400 hover:border-neutral-900 hover:text-neutral-900 transition-all"
              >
                {label}
              </button>
            ))}
          </div>

          {/* Input Area */}
          <form onSubmit={handleSendMessage} className="p-6 bg-white border-t border-gray-100 flex items-center gap-3">
            <input 
              type="text" 
              value={inputValue} 
              onChange={(e) => setInputValue(e.target.value)} 
              placeholder="Write a message..."
              className="flex-1 bg-neutral-50 px-6 py-4 rounded-full text-xs font-medium tracking-wide outline-none border border-transparent focus:bg-white focus:border-neutral-200 transition-all placeholder:text-gray-300"
            />
            <button 
              type="submit" 
              className="w-12 h-12 bg-neutral-900 text-white rounded-full flex items-center justify-center hover:bg-neutral-800 hover:scale-105 active:scale-95 transition-all shadow-xl shadow-neutral-200"
            >
              <Send size={18} />
            </button>
          </form>
        </div>
      )}
    </>
  );
};

export default ChatAssistant;
