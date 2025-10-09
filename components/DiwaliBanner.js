'use client';

import Link from 'next/link';

export default function DiwaliBanner() {
  return (
    <section className="relative overflow-hidden">
      {/* Diya Section - Dark Blue */}
      <div className="bg-blue-900 py-8 md:py-12">
        <div className="container">
          <div className="flex items-center justify-between">
            {/* Diya Icon */}
            <div className="flex items-center">
              <div className="w-16 h-16 bg-orange-400 rounded-full flex items-center justify-center">
                <div className="w-8 h-8 bg-orange-300 rounded-full"></div>
              </div>
            </div>

            {/* Sale Text */}
            <div className="text-center flex-1">
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">
                DIWALI BIGGEST SALE
              </h2>
              <div className="text-6xl md:text-8xl font-black text-white mb-4">
                OFFERS
              </div>
              <p className="text-lg text-white mb-6">
                Get upto 60% off on all products
              </p>
              <Link 
                href="/products" 
                className="bg-blue-900 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-blue-800 transition-colors"
              >
                SHOP NOW
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Yellow Section with Sparkles */}
      <div className="bg-yellow-400 py-4 relative">
        <div className="container text-center">
          <div className="flex justify-center items-center space-x-2">
            <span className="text-2xl">✨</span>
            <span className="text-lg font-semibold text-black">Limited Time Offer</span>
            <span className="text-2xl">✨</span>
          </div>
        </div>
      </div>
    </section>
  );
}
