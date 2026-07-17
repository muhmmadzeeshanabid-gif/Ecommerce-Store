"use client";
import React from 'react';
import { Scale, ShieldAlert, FileText, Lock, Globe, ShoppingBag, ArrowRight } from 'lucide-react';
import Link from 'next/link';

const TermsPage = () => {
  React.useEffect(() => {
    document.title = "Terms & Conditions | Zara Store";
  }, []);

  const termCards = [
    { 
      title: "General Usage", 
      icon: Globe,
      desc: "By accessing this digital boutique, you agree to comply with all local and international laws." 
    },
    { 
      title: "Intellectual Property", 
      icon: FileText,
      desc: "All visual assets, design language, and text remain the exclusive property of our brand." 
    },
    { 
      title: "Order Acceptance", 
      icon: ShoppingBag,
      desc: "We reserve the right to recalibrate product availability, pricing, and descriptions at any moment." 
    },
    { 
      title: "Security & Access", 
      icon: Lock,
      desc: "Users are responsible for maintaining the confidentiality of their account information." 
    },
    { 
      title: "Governing Law", 
      icon: Scale,
      desc: "These terms are governed by the laws of the jurisdiction where our boutique operates." 
    },
    { 
      title: "Liability Limit", 
      icon: ShieldAlert,
      desc: "We are not liable for any indirect or consequential damages arising from the use of our services." 
    }
  ];

  return (
    <div className="min-h-screen bg-white text-neutral-900">
      
      {/* HERO SECTION */}
      <section className="relative h-[45vh] flex items-center justify-center overflow-hidden bg-neutral-900">
        <img 
          src="/terms_hero_1778053772259.png" 
          alt="Terms Hero" 
          className="absolute inset-0 w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-black/40" />
        
        <div className="container mx-auto px-6 lg:px-20 relative z-10 text-center">
          <h1 className="text-4xl lg:text-5xl font-bold text-white mb-6 uppercase tracking-tight">Terms & Conditions</h1>
          <p className="text-gray-200 max-w-2xl mx-auto text-base font-normal leading-relaxed opacity-90 uppercase tracking-widest">
            Legal transparency for a secure shopping experience.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-6 lg:px-20 py-16 pb-10">
        <div className="max-w-6xl mx-auto">
          
          {/* TERMS CARDS GRID - Matching the 'Boutique Card' style they liked */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-24">
            {termCards.map((card, idx) => (
              <div key={idx} className="py-8 px-10 bg-white border border-gray-100 rounded-[32px] hover:border-black hover:shadow-xl transition-all duration-500 group flex flex-col justify-between min-h-[260px]">
                <div>
                  <div className="w-12 h-12 bg-neutral-50 rounded-xl flex items-center justify-center mb-6 group-hover:bg-black transition-all shadow-sm">
                    <card.icon size={24} className="text-neutral-900 group-hover:text-white transition-all" />
                  </div>
                  <h3 className="text-base font-bold mb-3 uppercase tracking-widest text-neutral-900 leading-tight">{card.title}</h3>
                  <p className="text-gray-400 text-xs font-bold uppercase tracking-wider leading-relaxed">
                    {card.desc}
                  </p>
                </div>
                <div className="pt-4 mt-6 border-t border-gray-50 flex items-center gap-2 text-neutral-400 group-hover:text-black transition-colors">
                  <span className="text-[9px] font-bold uppercase tracking-[0.2em]">Read Policy</span>
                  <ArrowRight size={12} />
                </div>
              </div>
            ))}
          </div>

          {/* FINAL CALL TO ACTION */}
          <div className="max-w-3xl mx-auto text-center">
            <div className="space-y-6">
              <p className="text-[10px] text-gray-400 font-bold uppercase tracking-[0.4em]">Ready to explore?</p>
              <Link href="/" className="inline-flex items-center gap-4 px-12 py-5 bg-black text-white text-[11px] font-black uppercase tracking-[0.3em] rounded-full hover:bg-neutral-800 hover:scale-105 transition-all">
                Continue Shopping <ArrowRight size={16} />
              </Link>
            </div>
          </div>

        </div>
      </div>
      <div className="h-10" />
    </div>
  );
};

export default TermsPage;
