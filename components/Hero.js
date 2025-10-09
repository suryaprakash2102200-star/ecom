'use client';

import Link from 'next/link';

export default function Hero() {
  return (
    <section className="relative bg-gradient-to-b from-green-800 via-green-700 to-green-600 text-white overflow-hidden">
      {/* Background Product Images */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute left-10 top-1/2 transform -translate-y-1/2 flex items-center space-x-4">
          {/* Product Bottles */}
          <div className="w-24 h-32 bg-amber-400 rounded-lg opacity-60 blur-sm"></div>
          <div className="w-16 h-20 bg-gray-300 rounded-lg opacity-60 blur-sm"></div>
          <div className="w-12 h-16 bg-gray-800 rounded-lg opacity-60 blur-sm"></div>
          {/* Leaves */}
          <div className="w-8 h-8 bg-green-300 rounded-full opacity-60 blur-sm"></div>
        </div>
      </div>

      <div className="container py-20 md:py-24 relative z-10">
        <div className="text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
            CareQ – Trusted Healthcare & Eco Products at Your Doorstep
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-white/90 max-w-4xl mx-auto">
            Discover our range of toxic-free, organic healthcare products designed to enhance your well-being.
          </p>
        </div>
      </div>
    </section>
  );
}
