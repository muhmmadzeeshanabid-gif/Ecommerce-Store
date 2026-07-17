"use client";
import React, { useState, useMemo, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, HelpCircle, MessageCircle, Truck, RefreshCcw, ShieldCheck, FileText, Search, ChevronDown, ChevronUp, ArrowRight, Send, Bot, Sparkles, X, User } from 'lucide-react';

const HelpPage = () => {
  useEffect(() => {
    document.title = "Customer Help & FAQ | Zara Store";
  }, []);

  const [openFaq, setOpenFaq] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState([
    { role: 'assistant', text: "Hello! I'm your Zara Virtual Assistant. How can I help you today?" }
  ]);
  const [inputValue, setInputValue] = useState("");
  const chatEndRef = useRef(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [chatMessages, isChatOpen]);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const newMessages = [...chatMessages, { role: 'user', text: inputValue }];
    setChatMessages(newMessages);
    setInputValue("");

    // Simulated Bot Response
    setTimeout(() => {
      setChatMessages(prev => [...prev, { 
        role: 'assistant', 
        text: "Thank you for your message. A specialist will be with you shortly, or you can check our FAQ section while you wait." 
      }]);
    }, 1000);
  };

  const categories = [
    { title: "Delivery & Shipping", Icon: Truck, description: "Track orders and view shipping methods.", link: "/delivery" },
    { title: "Returns & Refunds", Icon: RefreshCcw, description: "How to return items and get refunds.", link: "/refund" },
    { title: "Privacy Policy", Icon: ShieldCheck, description: "How we protect your personal data.", link: "/privacy" },
    { title: "Terms of Service", Icon: FileText, description: "Our store rules and conditions.", link: "/terms" }
  ];

  const faqs = [
    { q: "How can I track my order?", a: "Once your order has been dispatched, you will receive an email with a tracking number and a link to the carrier's website." },
    { q: "What is your return policy?", a: "We offer a 30-day return policy. Items must be in original condition with tags." },
    { q: "Do you ship internationally?", a: "Yes, we ship to over 100 countries worldwide." },
    { q: "How long does delivery take?", a: "Standard shipping takes 5-7 business days, Express takes 2-3 days." }
  ];

  const filteredFaqs = useMemo(() => {
    if (!searchQuery) return faqs;
    return faqs.filter(faq => 
      faq.q.toLowerCase().includes(searchQuery.toLowerCase()) || 
      faq.a.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  return (
    <div className="min-h-screen bg-white text-neutral-900">
      
      {/* HERO SECTION */}
      <section className="relative h-[45vh] flex items-center justify-center overflow-hidden bg-neutral-900">
        <img src="/support_hero_1778053709931.png" alt="Support Hero" className="absolute inset-0 w-full h-full object-cover opacity-60" />
        <div className="absolute inset-0 bg-black/30" />
        <div className="container mx-auto px-6 lg:px-20 relative z-10 text-center">
          <h1 className="text-4xl lg:text-5xl font-bold text-white mb-6 uppercase tracking-tight">Customer Support</h1>
          <p className="text-gray-100 max-w-2xl mx-auto mb-10 text-base font-normal opacity-90">Find answers to common questions about shipping, returns, and your orders.</p>
          <div className="relative max-w-lg mx-auto group">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-neutral-400 group-focus-within:text-neutral-900 transition-colors" size={18} />
            <input 
              type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Search help topics..."
              className="w-full bg-white/95 backdrop-blur-sm border border-white/10 text-neutral-900 pl-14 pr-4 py-4 rounded-full focus:ring-4 focus:ring-white/20 outline-none transition-all shadow-2xl placeholder:text-gray-400 font-medium text-sm"
            />
          </div>
        </div>
      </section>

      <div className="container mx-auto px-6 lg:px-20 py-16">
        {/* CATEGORIES GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-24">
          {categories.map((cat, index) => (
            <Link key={index} href={cat.link} className="py-8 px-10 bg-white border border-gray-100 rounded-[32px] hover:border-black hover:shadow-xl transition-all duration-500 group flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 bg-neutral-50 rounded-xl flex items-center justify-center mb-6 group-hover:bg-black group-hover:text-white transition-all shadow-sm">
                  <cat.Icon className="w-6 h-6 text-neutral-900 group-hover:text-white transition-all" />
                </div>
                <h3 className="text-base font-bold mb-3 uppercase tracking-widest text-neutral-900">{cat.title}</h3>
                <p className="text-gray-400 text-xs font-bold uppercase tracking-wider leading-relaxed mb-6">{cat.description}</p>
              </div>
              <div className="flex items-center gap-2 text-neutral-900 group-hover:translate-x-2 transition-transform">
                <span className="text-[10px] font-bold uppercase tracking-[0.2em]">Explore</span>
                <ArrowRight size={14} />
              </div>
            </Link>
          ))}
        </div>

        {/* ACCORDION FAQ SECTION */}
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-bold uppercase tracking-tight mb-2 text-neutral-900">Frequently Asked Questions</h2>
            <p className="text-gray-500 text-sm italic">Quick solutions for common inquiries.</p>
          </div>
          <div className="space-y-3">
            {filteredFaqs.length > 0 ? filteredFaqs.map((faq, index) => (
              <div key={index} className="border border-gray-100 rounded-xl overflow-hidden shadow-sm bg-white hover:border-gray-200 transition-colors">
                <button onClick={() => setOpenFaq(openFaq === index ? null : index)} className="w-full px-6 py-5 flex items-center justify-between bg-white hover:bg-neutral-50 transition-colors text-left">
                  <span className="text-base font-bold text-neutral-900">{faq.q}</span>
                  {openFaq === index ? <ChevronUp size={18} className="text-neutral-900" /> : <ChevronDown size={18} className="text-gray-400" />}
                </button>
                {openFaq === index && <div className="px-6 pb-6 pt-1 bg-white text-gray-600 text-sm leading-relaxed border-t border-gray-50 animate-in fade-in slide-in-from-top-1">{faq.a}</div>}
              </div>
            )) : <div className="text-center py-10"><HelpCircle size={48} className="mx-auto text-gray-200 mb-4" /><p className="text-gray-400 text-sm">No results found for "{searchQuery}"</p></div>}
          </div>
        </div>

        {/* CONTACT SECTION */}
        <div className="mt-24 p-8 lg:p-12 bg-neutral-950 rounded-[40px] flex flex-col lg:flex-row items-center justify-between gap-8 shadow-2xl relative overflow-hidden">
          <div className="text-center lg:text-left relative z-10">
            <h2 className="text-2xl lg:text-3xl font-bold uppercase tracking-tight mb-2 text-white">Need Personal Help?</h2>
            <p className="text-gray-400 text-base">Speak with our dedicated support specialists.</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto relative z-10">
            <a href="mailto:support@zara.st" className="group relative inline-flex items-center justify-center gap-3 px-8 py-4 bg-white text-neutral-900 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-neutral-100 transition-all shadow-xl hover:scale-[1.02]">
              <Send size={14} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              Email Support
            </a>
            <button 
              onClick={() => setIsChatOpen(true)}
              className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-white/5 border border-white/10 text-white rounded-full text-xs font-bold uppercase tracking-widest hover:bg-white/10 hover:border-white/20 transition-all text-center group"
            >
              <Bot size={16} className="group-hover:rotate-12 transition-transform" />
              Live Assistant <Sparkles size={12} className="text-yellow-400 animate-pulse" />
            </button>
          </div>
        </div>
      </div>

      <div className="h-6" />
    </div>
  );
};

export default HelpPage;
