'use client';

import Link from 'next/link';

export default function BioEnzymeBenefits() {
  return (
    <section className="py-16 bg-white">
      <div className="container">
        <div className="text-center">
          <h2 className="text-3xl font-bold mb-4 text-gray-900">
            Discover the Benefits of Bio-enzyme products
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Explore our range of organic healthcare products and experience the difference.
          </p>
          <Link 
            href="/products" 
            className="bg-green-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-green-700 transition-colors"
          >
            Shop Now
          </Link>
        </div>
      </div>
    </section>
  );
}
