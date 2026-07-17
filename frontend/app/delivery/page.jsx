"use client";
import React from 'react';
import Link from 'next/link';
import { ArrowLeft, Truck, Globe, Clock, Package } from 'lucide-react';

const DeliveryPage = () => {
  React.useEffect(() => {
    document.title = "Shipping & Delivery Info | Zara Store";
  }, []);

  return (
    <div className="min-h-screen bg-white text-neutral-900">
      
      {/* HERO SECTION */}
      <section className="relative h-[50vh] flex items-center justify-center overflow-hidden bg-neutral-900">
        <img 
          src="/delivery_hero_1778053727760.png" 
          alt="Delivery Hero" 
          className="absolute inset-0 w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-black/30" />
        
        <div className="container mx-auto px-6 lg:px-20 relative z-10 text-center">
          <h1 className="text-4xl lg:text-6xl font-bold text-white mb-6 uppercase tracking-tight">Delivery & Shipping</h1>
          <p className="text-gray-100 max-w-2xl mx-auto text-lg font-normal leading-relaxed">
            Fast, reliable, and secure worldwide shipping for your luxury items.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-6 lg:px-20 py-20 pb-10">
        {/* INFO GRID */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-24">
          <div className="p-10 bg-white border border-gray-100 rounded-[32px] text-center group hover:border-neutral-900 transition-all shadow-sm">
            <div className="w-16 h-16 bg-neutral-50 rounded-2xl flex items-center justify-center mb-8 mx-auto group-hover:bg-neutral-900 group-hover:text-white transition-all">
              <Clock size={28} className="text-neutral-900 group-hover:text-white" />
            </div>
            <h3 className="text-xl font-bold mb-4 uppercase tracking-tight text-neutral-900">Processing</h3>
            <p className="text-gray-600 leading-relaxed">
              Orders are meticulously processed within 1-2 business days and quality-checked before dispatch.
            </p>
          </div>
          <div className="p-10 bg-white border border-gray-100 rounded-[32px] text-center group hover:border-neutral-900 transition-all shadow-sm">
            <div className="w-16 h-16 bg-neutral-50 rounded-2xl flex items-center justify-center mb-8 mx-auto group-hover:bg-neutral-900 group-hover:text-white transition-all">
              <Globe size={28} className="text-neutral-900 group-hover:text-white" />
            </div>
            <h3 className="text-xl font-bold mb-4 uppercase tracking-tight text-neutral-900">Worldwide</h3>
            <p className="text-gray-600 leading-relaxed">
              We deliver to over 100 countries globally using premium courier partners like DHL and FedEx.
            </p>
          </div>
          <div className="p-10 bg-white border border-gray-100 rounded-[32px] text-center group hover:border-neutral-900 transition-all shadow-sm">
            <div className="w-16 h-16 bg-neutral-50 rounded-2xl flex items-center justify-center mb-8 mx-auto group-hover:bg-neutral-900 group-hover:text-white transition-all">
              <Package size={28} className="text-neutral-900 group-hover:text-white" />
            </div>
            <h3 className="text-xl font-bold mb-4 uppercase tracking-tight text-neutral-900">Insured</h3>
            <p className="text-gray-600 leading-relaxed">
              Every shipment is fully insured and tracked from our boutique door to your residence.
            </p>
          </div>
        </div>

        {/* RATES SECTION */}
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-10 text-center uppercase tracking-tight text-neutral-900">Shipping Rates</h2>
          <div className="overflow-hidden border border-gray-100 rounded-[32px] shadow-sm">
            <table className="w-full text-left border-collapse bg-white">
              <thead className="bg-neutral-50 border-b border-gray-100">
                <tr>
                  <th className="px-8 py-6 text-[10px] uppercase tracking-[0.2em] font-bold text-gray-500">Service</th>
                  <th className="px-8 py-6 text-[10px] uppercase tracking-[0.2em] font-bold text-gray-500">Transit Time</th>
                  <th className="px-8 py-6 text-[10px] uppercase tracking-[0.2em] font-bold text-gray-500 text-right">Cost</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-sm">
                <tr className="hover:bg-neutral-50 transition-colors">
                  <td className="px-8 py-6 font-bold text-neutral-900">Standard Delivery</td>
                  <td className="px-8 py-6 text-gray-600">5-7 Business Days</td>
                  <td className="px-8 py-6 text-right font-bold text-neutral-900">$10.00 <span className="text-[10px] block text-gray-400 font-normal uppercase tracking-widest">(Free over $150)</span></td>
                </tr>
                <tr className="hover:bg-neutral-50 transition-colors">
                  <td className="px-8 py-6 font-bold text-neutral-900">Priority Express</td>
                  <td className="px-8 py-6 text-gray-600">2-3 Business Days</td>
                  <td className="px-8 py-6 text-right font-bold text-neutral-900">$25.00</td>
                </tr>
                <tr className="hover:bg-neutral-50 transition-colors">
                  <td className="px-8 py-6 font-bold text-neutral-900">International Priority</td>
                  <td className="px-8 py-6 text-gray-600">10-15 Business Days</td>
                  <td className="px-8 py-6 text-right font-bold text-neutral-900">$35.00</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

      </div>
      <div className="h-4" />
    </div>
  );
};

export default DeliveryPage;
