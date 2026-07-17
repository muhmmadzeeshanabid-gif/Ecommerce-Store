"use client";

import React from 'react';
import Image from 'next/image';
import { X, CheckCircle } from 'lucide-react';
import { useNotification } from '../context/NotificationContext';

const GlobalNotification = () => {
  const { notification, clearNotification } = useNotification();

  if (!notification) return null;

  return (
    <div className="fixed bottom-8 right-8 z-[3000] animate-in slide-in-from-right-10 fade-in duration-500">
      <div className="bg-white border border-gray-100 shadow-[0_20px_50px_rgba(0,0,0,0.1)] p-4 rounded-[24px] flex items-center gap-4 min-w-[320px] max-w-[400px]">
        {/* Product Image */}
        {notification.image ? (
          <div className="relative w-16 h-20 bg-gray-50 rounded-xl overflow-hidden flex-shrink-0">
            <Image 
              src={notification.image} 
              alt="Notification Item" 
              fill 
              className="object-cover"
            />
          </div>
        ) : (
          <div className="w-12 h-12 bg-green-50 text-green-500 flex items-center justify-center rounded-full flex-shrink-0">
            <CheckCircle size={24} />
          </div>
        )}

        {/* Content */}
        <div className="flex-grow">
          <p className="text-[10px] font-bold text-green-500 uppercase tracking-widest mb-1">Success</p>
          <p className="text-sm font-medium text-black line-clamp-2">{notification.message}</p>
        </div>

        {/* Close */}
        <button 
          onClick={clearNotification}
          className="p-2 text-gray-300 hover:text-black transition-colors"
        >
          <X size={20} />
        </button>
      </div>
    </div>
  );
};

export default GlobalNotification;
