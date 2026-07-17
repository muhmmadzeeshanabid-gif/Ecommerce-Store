"use client";
import React from 'react';
import Link from 'next/link';
import { ArrowLeft, Shield, Lock, Eye, ShieldCheck, Mail } from 'lucide-react';

const PrivacyPage = () => {
  React.useEffect(() => {
    document.title = "Privacy Policy | Zara Store";
  }, []);

  return (
    <div className="min-h-screen bg-white text-neutral-900">
      
      {/* HERO SECTION */}
      <section className="relative h-[50vh] flex items-center justify-center overflow-hidden bg-neutral-900">
        <img 
          src="/privacy_hero_1778053744033.png" 
          alt="Privacy Hero" 
          className="absolute inset-0 w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-black/40" />
        
        <div className="container mx-auto px-6 lg:px-20 relative z-10 text-center">
          <h1 className="text-4xl lg:text-6xl font-bold text-white mb-6 uppercase tracking-tight">Privacy Policy</h1>
          <p className="text-gray-200 max-w-2xl mx-auto text-lg font-light leading-relaxed">
            Simple, transparent, and secure. We value your privacy as much as you do.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-6 lg:px-20 py-20 pb-0">
        <div className="max-w-3xl mx-auto space-y-16">
          
          {/* SECTION 1: DATA COLLECTION */}
          <div className="space-y-6">
            <div className="flex items-center gap-4 text-gray-300 mb-2">
              <span className="text-sm font-bold uppercase tracking-widest">01</span>
              <div className="h-[1px] flex-grow bg-gray-200" />
            </div>
            <h2 className="text-2xl font-bold uppercase tracking-tight flex items-center gap-4 text-neutral-900">
              <Shield size={24} className="text-gray-400" />
              Information We Collect
            </h2>
            <p className="text-lg text-gray-600 font-normal leading-relaxed">
              We only collect information that is necessary for processing your orders, such as your name, email, and shipping address. We do not track your activity outside of our store or sell your data to third parties.
            </p>
          </div>

          {/* SECTION 2: SECURITY */}
          <div className="space-y-6 p-10 bg-neutral-50 rounded-[32px] border border-neutral-100 shadow-sm">
            <div className="flex items-center gap-4 text-gray-200 mb-2">
              <span className="text-sm font-bold uppercase tracking-widest">02</span>
              <div className="h-[1px] flex-grow bg-gray-200" />
            </div>
            <h2 className="text-2xl font-bold uppercase tracking-tight flex items-center gap-4 text-neutral-900">
              <Lock size={24} className="text-gray-400" />
              Data Security
            </h2>
            <p className="text-lg text-gray-600 font-normal leading-relaxed">
              Your personal information is encrypted using high-level SSL technology. Payment details are handled by secure, certified partners and never touch our servers.
            </p>
          </div>

          {/* SECTION 3: YOUR RIGHTS */}
          <div className="space-y-6">
            <div className="flex items-center gap-4 text-gray-300 mb-2">
              <span className="text-sm font-bold uppercase tracking-widest">03</span>
              <div className="h-[1px] flex-grow bg-gray-200" />
            </div>
            <h2 className="text-2xl font-bold uppercase tracking-tight flex items-center gap-4 text-neutral-900">
              <Eye size={24} className="text-gray-400" />
              Your Rights
            </h2>
            <p className="text-lg text-gray-600 font-normal leading-relaxed">
              You have the right to access, update, or delete your personal records at any time. Just reach out to our team, and we will handle it immediately.
            </p>
          </div>

          {/* CONTACT BOX */}
          <div className="pt-16 border-t border-neutral-100 text-center pb-10">
            <div className="bg-neutral-50 p-10 rounded-[32px] border border-neutral-100">
              <h3 className="text-xl font-bold mb-4 uppercase tracking-tight text-neutral-900">Need to contact our privacy team?</h3>
              <p className="text-gray-600 mb-8 font-normal">Our specialists are available to answer any questions you have regarding your data.</p>
              <a 
                href="mailto:privacy@zara.st" 
                className="inline-flex items-center gap-3 px-10 py-4 bg-neutral-900 text-white rounded-full text-xs font-bold uppercase tracking-widest hover:bg-neutral-800 transition-all shadow-lg"
              >
                <Mail size={16} />
                Email Support
              </a>
            </div>
          </div>

        </div>
      </div>
      
      <div className="h-4" />
    </div>
  );
};

export default PrivacyPage;
