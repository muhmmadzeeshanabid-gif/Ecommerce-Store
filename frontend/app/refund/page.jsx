"use client";
import React, { useState } from 'react';
import Link from 'next/link';
import { RefreshCcw, CheckCircle, Plus, Minus, ArrowRight, ClipboardCheck, BadgeCheck } from 'lucide-react';

const RefundPage = () => {
  React.useEffect(() => {
    document.title = "Returns & Refunds | Zara Store";
  }, []);

  const [openFaq, setOpenFaq] = useState(null);

  const faqs = [
    { q: "How long does a refund take?", a: "Once your return is inspected, refunds are processed within 5 business days to your original payment method. You will receive an automated confirmation email once the transaction is complete." },
    { q: "Can I exchange for a different size?", a: "Yes, we offer complimentary exchanges for different sizes of the same item. If the size you need is out of stock, we will issue a store credit or full refund instead." },
    { q: "Do I have to pay for shipping?", a: "We provide pre-paid shipping labels for all domestic returns and exchanges. Simply print the label from your dashboard and drop it off at any authorized courier location." },
    { q: "What is the policy for international returns?", a: "International customers are responsible for return shipping costs. We recommend using a trackable service as we cannot be held responsible for lost international packages." }
  ];

  return (
    <div className="min-h-screen bg-white text-neutral-900">
      
      {/* HERO SECTION */}
      <section className="relative h-[45vh] flex items-center justify-center overflow-hidden bg-neutral-900">
        <img 
          src="/refund_hero_1778053758893.png" 
          alt="Refund Hero" 
          className="absolute inset-0 w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-black/40" />
        
        <div className="container mx-auto px-6 lg:px-20 relative z-10 text-center">
          <h1 className="text-4xl lg:text-5xl font-bold text-white mb-6 uppercase tracking-tight">Returns & Refunds</h1>
          <p className="text-gray-200 max-w-2xl mx-auto text-base font-normal leading-relaxed opacity-90">
            Confidence in every acquisition. We offer a simple and fair return process for your peace of mind.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-6 lg:px-20 py-16 pb-10">
        <div className="max-w-6xl mx-auto">
          
          {/* POLICIES GRID - Adjusted Height & Width */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-24">
            {[
              { icon: CheckCircle, title: "30-Day Window", desc: "Returns must be initiated within 30 days of delivery." },
              { icon: RefreshCcw, title: "Exchanges", desc: "Complimentary exchanges on all domestic orders." },
              { icon: ClipboardCheck, title: "Easy Tracking", desc: "Monitor status in real-time through your dashboard." },
              { icon: BadgeCheck, title: "Inspected", desc: "Every return is inspected by our QC team." }
            ].map((item, idx) => (
              <div key={idx} className="py-8 px-10 bg-white border border-gray-100 rounded-[32px] hover:border-black hover:shadow-xl transition-all duration-500 group flex flex-col justify-between">
                <div>
                  <div className="w-12 h-12 bg-neutral-50 rounded-xl flex items-center justify-center mb-6 group-hover:bg-black transition-all shadow-sm">
                    <item.icon size={24} className="text-neutral-900 group-hover:text-white transition-all" />
                  </div>
                  <h3 className="text-sm font-bold mb-3 uppercase tracking-widest text-neutral-900 leading-tight">{item.title}</h3>
                  <p className="text-gray-400 text-[10px] uppercase font-bold tracking-wider leading-relaxed">
                    {item.desc}
                  </p>
                </div>
                <div className="pt-4 mt-4 border-t border-gray-50 flex items-center gap-2 text-neutral-400 group-hover:text-black transition-colors">
                  <span className="text-[9px] font-bold uppercase tracking-[0.2em]">Policy Info</span>
                  <ArrowRight size={12} />
                </div>
              </div>
            ))}
          </div>

          {/* RETURN PROCESS */}
          <section className="mb-24">
            <div className="text-center mb-16">
              <span className="text-[9px] font-bold uppercase tracking-[0.4em] text-neutral-400 mb-2 block">Simplified Flow</span>
              <h2 className="text-3xl font-bold uppercase tracking-tighter text-neutral-900">The Return Journey</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { step: "01", title: "Authorization", desc: "Generate a unique return code from your dashboard." },
                { step: "02", title: "Dispatch", desc: "Pack items securely using our pre-paid shipping label." },
                { step: "03", title: "Resolution", desc: "Receive refund or exchange within 5 business days." }
              ].map((item, idx) => (
                <div key={idx} className="relative group">
                  <div className="p-10 bg-neutral-50 rounded-[40px] border border-gray-100 group-hover:bg-white group-hover:border-black transition-all duration-500 h-full">
                    <div className="text-5xl font-black text-neutral-100 group-hover:text-black/5 transition-colors mb-6">{item.step}</div>
                    <h4 className="text-sm font-bold uppercase tracking-widest text-neutral-900 mb-3">{item.title}</h4>
                    <p className="text-gray-400 text-xs font-bold uppercase tracking-wider leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* FAQ SECTION WITH BACKGROUND AND NO TEXT ANIMATION */}
          <section className="bg-neutral-50 rounded-[48px] p-8 md:p-16 mb-16">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-16">
                <span className="text-[9px] font-bold uppercase tracking-[0.3em] text-neutral-400 mb-2 block">Policies</span>
                <h2 className="text-3xl font-bold uppercase tracking-tighter text-neutral-900">Common Questions</h2>
              </div>
              
              <div className="space-y-4">
                {faqs.map((faq, idx) => (
                  <div key={idx} className="bg-white rounded-3xl border border-gray-100 overflow-hidden hover:border-black transition-all duration-300">
                    <button 
                      onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                      className="w-full p-8 flex items-center justify-between text-left"
                    >
                      <span className="text-sm md:text-base font-bold uppercase tracking-widest text-neutral-900">{faq.q}</span>
                      <div className={`p-2 rounded-full transition-all duration-300 ${openFaq === idx ? 'bg-black text-white' : 'bg-neutral-50 text-neutral-400'}`}>
                        {openFaq === idx ? <Minus size={18} /> : <Plus size={18} />}
                      </div>
                    </button>
                    {openFaq === idx && (
                      <div className="px-8 pb-8 animate-in fade-in slide-in-from-top-2 duration-300">
                        <p className="text-xs md:text-sm text-gray-500 font-bold uppercase tracking-widest leading-loose max-w-3xl">
                          {faq.a}
                        </p>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              <div className="mt-16 text-center">
                <p className="text-xs text-gray-400 font-bold uppercase tracking-widest mb-6">Still have questions?</p>
                <Link href="/help" className="inline-flex items-center gap-4 px-10 py-5 bg-black text-white text-[11px] font-bold uppercase tracking-[0.2em] rounded-full hover:bg-neutral-800 transition-all">
                  Access Full Help Center <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </section>

        </div>
      </div>
      <div className="h-20" />
    </div>
  );
};

export default RefundPage;
