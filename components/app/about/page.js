'use client';

import Header from '../../components/Header';
import Footer from '../../components/Footer';
import Link from 'next/link';
import { Eye, Flag, Diamond } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        {/* Hero Section */}
        <section className="relative bg-gradient-to-b from-green-700 via-green-800 to-green-900 text-white py-20 md:py-24 overflow-hidden">
          <div className="container relative z-10 text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              CareQ - Non-Toxic, Biodegradable, Bioenzyme Products You Can Trust
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-white/90 max-w-4xl mx-auto">
              Promoting quality and sustainability for healthier living
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/products" className="bg-green-500 hover:bg-green-600 text-white text-lg px-8 py-4 rounded-xl font-semibold transition-all duration-300">
                Shop Now
              </Link>
              <Link href="/brands" className="bg-white text-green-700 border border-green-700 hover:bg-gray-100 text-lg px-8 py-4 rounded-xl font-semibold transition-all duration-300">
                Explore Brands
              </Link>
            </div>
          </div>
          {/* Blurred product bottles in background */}
          <div className="absolute bottom-0 right-0 opacity-20 translate-x-1/4 translate-y-1/4">
            <div className="flex items-center space-x-4">
              <div className="w-24 h-32 bg-white/30 rounded-lg blur-sm"></div>
              <div className="w-16 h-20 bg-white/30 rounded-lg blur-sm"></div>
              <div className="w-12 h-16 bg-white/30 rounded-lg blur-sm"></div>
            </div>
          </div>
        </section>

        {/* About Us Section */}
        <section className="py-16 bg-white">
          <div className="container">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">About us:</h2>
            <p className="text-lg text-gray-700 leading-relaxed">
              At CareQ, we are dedicated to providing non-toxic, biodegradable, and bioenzyme-based
              healthcare solutions. Our products are designed to promote healthier living while minimizing
              environmental impact. We believe in transparency, sustainability, and the power of nature to
              enhance well-being.
            </p>
          </div>
        </section>

        {/* Eco-Friendly Healthcare Section */}
        <section className="py-16 bg-green-50">
          <div className="container text-center">
            <div className="flex flex-col md:flex-row justify-center items-center gap-8 mb-8">
              {/* Product Bottle 1 */}
              <div className="relative w-40 h-40 bg-green-100 rounded-lg flex items-center justify-center">
                <div className="w-24 h-32 bg-green-200 rounded-lg relative">
                  <div className="absolute top-2 left-2 w-4 h-4 bg-green-600 rounded-full"></div>
                  <div className="absolute bottom-2 left-2 right-2 bg-white rounded p-1">
                    <div className="text-xs text-gray-600">NON-TOXIC</div>
                    <div className="text-xs text-gray-600">DAILY FOR HOME</div>
                  </div>
                </div>
              </div>
              
              {/* Product Bottle 2 */}
              <div className="relative w-40 h-40 bg-green-100 rounded-lg flex items-center justify-center">
                <div className="w-20 h-28 bg-green-200 rounded-lg relative">
                  <div className="absolute top-2 left-2 w-4 h-4 bg-green-600 rounded-full"></div>
                  <div className="absolute bottom-2 left-2 right-2 bg-white rounded p-1">
                    <div className="text-xs text-gray-600">NON-TOXIC</div>
                    <div className="text-xs text-gray-600">SOFT FOR HOME</div>
                  </div>
                </div>
              </div>
              
              {/* Product Tube */}
              <div className="relative w-40 h-40 bg-green-100 rounded-lg flex items-center justify-center">
                <div className="w-16 h-24 bg-white rounded-lg relative">
                  <div className="absolute top-2 left-2 w-4 h-4 bg-green-600 rounded-full"></div>
                  <div className="absolute bottom-2 left-2 right-2 bg-white rounded p-1">
                    <div className="text-xs text-gray-600">ECO-FRIENDLY</div>
                    <div className="text-xs text-gray-600">DAILY FOR YOU</div>
                  </div>
                </div>
              </div>
            </div>
            <p className="text-xl font-semibold text-gray-800">Eco-Friendly Healthcare</p>
          </div>
        </section>

        {/* Vision & Mission / Our Guiding Principles Section */}
        <section className="py-16 bg-white">
          <div className="container">
            <p className="text-lg text-gray-600 text-center mb-2">Vision & Mission</p>
            <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Our Guiding Principles</h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-white p-6 rounded-lg shadow-md text-center">
                <div className="flex justify-center mb-4">
                  <Eye className="h-10 w-10 text-green-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Vision</h3>
                <p className="text-gray-700">
                  To be the leading provider of eco-friendly healthcare solutions,
                  empowering individuals to live healthier, more sustainable lives.
                </p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-md text-center">
                <div className="flex justify-center mb-4">
                  <Flag className="h-10 w-10 text-green-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Mission</h3>
                <p className="text-gray-700">
                  To develop and deliver innovative, non-toxic, and biodegradable products
                  that enhance well-being and protect the environment.
                </p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-md text-center">
                <div className="flex justify-center mb-4">
                  <Diamond className="h-10 w-10 text-green-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Commitment</h3>
                <p className="text-gray-700">
                  We are committed to quality, sustainability, and transparency in all our practices,
                  ensuring our products meet the highest standards of safety and efficacy.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Categories Section */}
        <section className="py-16 bg-gray-50">
          <div className="container">
            <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Featured Categories</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {/* Bioenzymes Card */}
              <div className="bg-white rounded-lg shadow-md overflow-hidden">
                <div className="relative h-48 w-full bg-green-100 flex items-center justify-center">
                  <div className="flex items-center space-x-2">
                    <div className="w-8 h-12 bg-white rounded"></div>
                    <div className="w-6 h-8 bg-amber-600 rounded"></div>
                    <div className="w-6 h-8 bg-amber-600 rounded"></div>
                  </div>
                </div>
                <div className="p-6 text-center">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Bioenzymes</h3>
                  <p className="text-gray-700">Powerful, natural solutions for various applications.</p>
                </div>
              </div>

              {/* Personal Care Card */}
              <div className="bg-white rounded-lg shadow-md overflow-hidden">
                <div className="relative h-48 w-full bg-amber-50 flex items-center justify-center">
                  <div className="flex items-center space-x-2">
                    <div className="w-8 h-12 bg-white rounded"></div>
                    <div className="w-6 h-10 bg-white rounded"></div>
                    <div className="w-6 h-8 bg-amber-600 rounded"></div>
                  </div>
                </div>
                <div className="p-6 text-center">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Personal Care</h3>
                  <p className="text-gray-700">Gentle, effective care for your body and well-being.</p>
                </div>
              </div>

              {/* Home Essentials Card */}
              <div className="bg-white rounded-lg shadow-md overflow-hidden">
                <div className="relative h-48 w-full bg-amber-50 flex items-center justify-center">
                  <div className="flex items-center space-x-1">
                    <div className="w-4 h-6 bg-amber-600 rounded"></div>
                    <div className="w-4 h-6 bg-amber-600 rounded"></div>
                    <div className="w-4 h-6 bg-amber-600 rounded"></div>
                    <div className="w-2 h-8 bg-amber-800 rounded"></div>
                  </div>
                </div>
                <div className="p-6 text-center">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Home Essentials</h3>
                  <p className="text-gray-700">Eco-friendly products for a cleaner, healthier home.</p>
                </div>
              </div>

              {/* Organic Foods Card */}
              <div className="bg-white rounded-lg shadow-md overflow-hidden">
                <div className="relative h-48 w-full bg-green-700 flex items-center justify-center">
                  <div className="flex flex-col items-center space-y-2">
                    <div className="w-8 h-8 bg-white rounded"></div>
                    <div className="flex space-x-1">
                      <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                      <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                      <div className="w-3 h-3 bg-orange-400 rounded-full"></div>
                    </div>
                    <div className="flex space-x-1">
                      <div className="w-3 h-3 bg-green-400 rounded"></div>
                      <div className="w-3 h-3 bg-green-400 rounded"></div>
                      <div className="w-3 h-3 bg-green-400 rounded"></div>
                    </div>
                  </div>
                </div>
                <div className="p-6 text-center">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Organic Foods</h3>
                  <p className="text-gray-700">Nourishing, organic options for a balanced diet.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Trusted By Section */}
        <section className="py-16 bg-white">
          <div className="container">
            <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Trusted By</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
              {/* EcoLife Card */}
              <div className="bg-green-700 text-white p-8 rounded-lg shadow-md text-center">
                <div className="flex justify-center mb-4">
                  <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center">
                    <div className="w-8 h-8 bg-green-600 rounded-full"></div>
                  </div>
                </div>
                <h3 className="text-2xl font-bold mb-2">PATTNER BRAND</h3>
                <p className="text-green-200 mb-4">NATURAL SAFE WORK</p>
                <p className="italic text-green-100">
                  "CareQ products have transformed our approach to healthcare. Their commitment to
                  sustainability is truly commendable."
                </p>
                <p className="font-semibold mt-4">- EcoLife</p>
              </div>

              {/* GreenCare Card */}
              <div className="bg-green-900 text-white p-8 rounded-lg shadow-md text-center">
                <div className="flex justify-center mb-4">
                  <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center">
                    <div className="w-8 h-8 bg-green-600 rounded-full"></div>
                  </div>
                </div>
                <h3 className="text-2xl font-bold mb-2">PARTNER</h3>
                <p className="text-green-400 mb-4">NATURAL SAFE WORK</p>
                <p className="italic text-green-200">
                  "We've partnered with CareQ for years, and their innovative solutions consistently exceed
                  our expectations."
                </p>
                <p className="font-semibold mt-4">- GreenCare</p>
              </div>

              {/* NatureWell Card */}
              <div className="bg-green-900 text-white p-8 rounded-lg shadow-md text-center">
                <div className="flex justify-center mb-4">
                  <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center">
                    <div className="w-8 h-8 bg-green-600 rounded-full"></div>
                  </div>
                </div>
                <h3 className="text-2xl font-bold mb-2">PARTNER</h3>
                <p className="text-green-400 mb-4">NATURAL SAFE WORK</p>
                <p className="italic text-green-200">
                  "CareQ's dedication to quality and environmental responsibility aligns perfectly
                  with our values."
                </p>
                <p className="font-semibold mt-4">- NatureWell</p>
              </div>
            </div>
            <p className="text-center text-gray-600 text-sm">Certified by EcoSafe and GreenSeal</p>
          </div>
        </section>

        {/* Stay Updated with CareQ Section */}
        <section className="py-16 bg-gray-100">
          <div className="container text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Stay Updated with CareQ</h2>
            <div className="flex flex-col sm:flex-row justify-center gap-4 max-w-lg mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent bg-white"
              />
              <button className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
