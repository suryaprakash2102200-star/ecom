'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function DynamicOfferBanner() {
  const [offer, setOffer] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCurrentOffer();
  }, []);

  const fetchCurrentOffer = async () => {
    try {
      const response = await fetch('/api/offers?current=true');
      const data = await response.json();
      setOffer(data.offer);
    } catch (error) {
      console.error('Error fetching offer:', error);
    } finally {
      setLoading(false);
    }
  };

  // Icon components for different festival types
  const getIcon = (iconType) => {
    const iconStyle = "w-16 h-16 rounded-full flex items-center justify-center text-2xl";
    
    switch (iconType) {
      case 'diya':
        return (
          <div className={`${iconStyle} bg-orange-400`}>
            <div className="w-8 h-8 bg-orange-300 rounded-full"></div>
          </div>
        );
      case 'christmas-tree':
        return (
          <div className={`${iconStyle} bg-green-500`}>
            <span className="text-white">🎄</span>
          </div>
        );
      case 'gift':
        return (
          <div className={`${iconStyle} bg-purple-500`}>
            <span className="text-white">🎁</span>
          </div>
        );
      case 'rice':
        return (
          <div className={`${iconStyle} bg-yellow-500`}>
            <span className="text-white">🌾</span>
          </div>
        );
      case 'sun':
        return (
          <div className={`${iconStyle} bg-yellow-400`}>
            <span className="text-white">☀️</span>
          </div>
        );
      case 'umbrella':
        return (
          <div className={`${iconStyle} bg-blue-500`}>
            <span className="text-white">☔</span>
          </div>
        );
      default:
        return (
          <div className={`${iconStyle} bg-orange-400`}>
            <div className="w-8 h-8 bg-orange-300 rounded-full"></div>
          </div>
        );
    }
  };

  if (loading) {
    return (
      <section className="relative overflow-hidden">
        <div className="bg-gray-200 py-8 md:py-12 animate-pulse">
          <div className="container">
            <div className="flex items-center justify-center">
              <div className="w-16 h-16 bg-gray-300 rounded-full"></div>
              <div className="ml-8">
                <div className="h-8 w-48 bg-gray-300 rounded mb-2"></div>
                <div className="h-12 w-32 bg-gray-300 rounded mb-4"></div>
                <div className="h-6 w-64 bg-gray-300 rounded"></div>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (!offer) {
    return null; // Don't show banner if no active offer
  }

  return (
    <section className="relative overflow-hidden">
      {/* Main Offer Section */}
      <div 
        className="py-8 md:py-12"
        style={{ backgroundColor: offer.background_color || '#1e40af' }}
      >
        <div className="container">
          <div className="flex items-center justify-between">
            {/* Icon */}
            <div className="flex items-center">
              {getIcon(offer.icon_type)}
            </div>

            {/* Offer Text */}
            <div className="text-center flex-1">
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">
                {offer.title}
              </h2>
              {offer.subtitle && (
                <div className="text-6xl md:text-8xl font-black text-white mb-4">
                  {offer.subtitle}
                </div>
              )}
              {offer.description && (
                <p className="text-lg text-white mb-6">
                  {offer.description}
                </p>
              )}
              <Link 
                href="/products" 
                className="inline-block px-8 py-4 rounded-lg font-semibold text-lg hover:opacity-90 transition-opacity"
                style={{ 
                  backgroundColor: offer.button_color || offer.background_color,
                  color: 'white'
                }}
              >
                {offer.button_text || 'SHOP NOW'}
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Accent Section */}
      <div 
        className="py-4 relative"
        style={{ backgroundColor: offer.accent_color || '#fbbf24' }}
      >
        <div className="container text-center">
          <div className="flex justify-center items-center space-x-2">
            <span className="text-2xl">✨</span>
            <span className="text-lg font-semibold text-black">
              Limited Time Offer
            </span>
            <span className="text-2xl">✨</span>
          </div>
        </div>
      </div>
    </section>
  );
}
