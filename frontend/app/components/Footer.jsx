"use client";
import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Mail, Phone } from 'lucide-react';

const Footer = () => {
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    setSubscribed(true);
    setTimeout(() => setSubscribed(false), 5000);
  };

  const categories = [
    { name: "Electronics & Tech", slug: "electronics-tech" },
    { name: "Men's Fashion", slug: "mens-fashion" },
    { name: "Women's Fashion", slug: "womens-fashion" },
    { name: "Home & Lifestyle", slug: "home-and-lifestyle" },
    { name: "Beauty & Personal Care", slug: "beauty-personal-care" },
    { name: "Sports & Outdoors", slug: "sports-outdoors" },
  ];

  return (
    <footer id="footer" className="bg-white text-black mt-24 border-t border-gray-100">

      <div className="container mx-auto px-6 lg:px-20 py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-12">

          {/* Column 1: Brand */}
          <div className="sm:col-span-2 lg:col-span-1 space-y-8">
            <Link href="/" className="text-3xl font-playfair italic font-bold tracking-tight uppercase text-black block">
              Zara
            </Link>
            <p className="text-[13px] text-zinc-500 leading-[1.8] tracking-wide font-medium max-w-[300px]">
              Premium fashion, minimal design. Built for those who appreciate the art of restraint.
            </p>
            <div className="flex gap-4">
              <a href="#" aria-label="Follow us on Facebook" className="w-10 h-10 rounded-full border border-gray-100 flex items-center justify-center text-gray-400 hover:bg-black hover:text-white transition-all duration-300">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
              </a>
              <a href="#" aria-label="Follow us on Twitter" className="w-10 h-10 rounded-full border border-gray-100 flex items-center justify-center text-gray-400 hover:bg-black hover:text-white transition-all duration-300">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
              </a>
              <a href="#" aria-label="Follow us on Instagram" className="w-10 h-10 rounded-full border border-gray-100 flex items-center justify-center text-gray-400 hover:bg-black hover:text-white transition-all duration-300">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
              </a>
            </div>
          </div>

          {/* Column 2: Categories */}
          <div className="space-y-6">
            <p className="text-base font-bold uppercase tracking-widest text-black">Categories</p>
            <ul className="space-y-4">
              {categories.map((cat) => (
                <li key={cat.slug}>
                  <Link href={`/categories/${cat.slug}`} className="text-sm text-gray-500 hover:text-black transition-colors">
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Help Center */}
          <div className="space-y-6">
            <p className="text-base font-bold uppercase tracking-widest text-black">Help Center</p>
            <ul className="space-y-4">
              <li><Link href="/help" className="text-sm text-gray-500 hover:text-black transition-colors">Customer Support</Link></li>
              <li><Link href="/refund" className="text-sm text-gray-500 hover:text-black transition-colors">Returns & Refunds</Link></li>
              <li><Link href="/delivery" className="text-sm text-gray-500 hover:text-black transition-colors">Delivery Info</Link></li>
              <li><Link href="/privacy" className="text-sm text-gray-500 hover:text-black transition-colors">Privacy Policy</Link></li>
              <li><Link href="/terms" className="text-sm text-gray-500 hover:text-black transition-colors">Terms of Service</Link></li>
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div className="space-y-6">
            <p className="text-base font-bold uppercase tracking-widest text-black">Contact</p>
            <div className="space-y-4">
              <a href="mailto:support@zara.st" className="flex items-center gap-3 text-sm text-gray-500 hover:text-black transition-colors">
                <Mail size={14} className="shrink-0" />
                support@zara.st
              </a>
              <a href="tel:+12025550192" className="flex items-center gap-3 text-sm text-gray-500 hover:text-black transition-colors">
                <Phone size={14} className="shrink-0" />
                +1 202 555 0192
              </a>
              <div className="flex items-start gap-3 text-sm text-gray-500 pt-2">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="mt-1 shrink-0"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
                <span className="leading-relaxed">121 Elite St, Paris<br />France 75001</span>
              </div>
            </div>
          </div>

          {/* Column 5: Newsletter */}
          <div className="space-y-6">
            <p className="text-base font-bold uppercase tracking-widest text-black">Newsletter</p>
            {subscribed ? (
              <div className="pt-2 animate-in fade-in slide-in-from-left-4 duration-700">
                <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-black">THANK YOU.</p>
              </div>
            ) : (
              <>
                <p className="text-sm text-gray-500 leading-relaxed font-light">Get early access to new drops & exclusive offers.</p>
                <form onSubmit={handleSubscribe} className="space-y-3">
                  <div className="flex items-center gap-0 bg-neutral-50 border border-neutral-100 p-1.5 rounded-full focus-within:border-black transition-all">
                    <input type="email" required placeholder="your@email.com" className="min-w-0 flex-1 bg-transparent px-4 py-2 text-xs text-black placeholder:text-gray-400 outline-none" />
                    <button type="submit" aria-label="Subscribe" className="flex-shrink-0 w-9 h-9 bg-black rounded-full flex items-center justify-center hover:bg-neutral-800 transition-all">
                      <ArrowRight size={16} className="text-white" />
                    </button>
                  </div>
                </form>
              </>
            )}
          </div>

        </div>
      </div>

      {/* BOTTOM BAR */}
      <div className="border-t border-gray-100 bg-white">
        <div className="container mx-auto px-6 lg:px-20 py-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-[10px] text-neutral-400 uppercase tracking-widest font-bold">
            © 2026 ZARA STORE — ALL RIGHTS RESERVED
          </div>
          
          {/* PAYMENT LOGOS IN ROUNDED BOXES AS PER REFERENCE IMAGE */}
          <div className="flex items-center gap-3">
            {/* Visa */}
            <div className="bg-[#f9f9f9] border border-gray-50 px-4 py-1.5 rounded-[4px] flex items-center justify-center h-8">
              <span className="text-[11px] font-black italic text-[#1A1F71] tracking-tighter">VISA</span>
            </div>
            
            {/* Mastercard */}
            <div className="bg-[#f9f9f9] border border-gray-50 px-3 py-1.5 rounded-[4px] flex items-center justify-center h-8">
              <div className="flex items-center">
                <div className="w-3.5 h-3.5 rounded-full bg-[#EB001B] opacity-90"></div>
                <div className="w-3.5 h-3.5 rounded-full bg-[#F79E1B] -ml-1.5 opacity-90"></div>
              </div>
            </div>

            {/* PayPal */}
            <div className="bg-[#f9f9f9] border border-gray-50 px-4 py-1.5 rounded-[4px] flex items-center justify-center h-8">
              <span className="text-[10px] font-bold text-[#003087] flex items-center">
                <span className="text-[#003087]">Pay</span><span className="text-[#009CDE]">Pal</span>
              </span>
            </div>

            {/* Amex */}
            <div className="bg-[#f9f9f9] border border-gray-50 px-4 py-1.5 rounded-[4px] flex items-center justify-center h-8">
              <span className="text-[9px] font-bold text-[#4D4D4D] tracking-widest uppercase">AMEX</span>
            </div>
          </div>
        </div>
      </div>

    </footer>
  );
};

export default Footer;
