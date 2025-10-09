'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import DealerHeader from '../../../components/DealerHeader';
import Footer from '../../../components/Footer';
import { Home, Package, FileText, HelpCircle, Star, Play, ArrowLeft } from 'lucide-react';

export default function DealerProductDetails({ params }) {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    fetchProduct();
  }, [params.id]);

  const fetchProduct = async () => {
    try {
      const response = await fetch(`/api/products/${params.id}`);
      if (response.ok) {
        const data = await response.json();
        setProduct(data.product);
      }
    } catch (error) {
      console.error('Error fetching product:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(price);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Product not found</h1>
          <Link href="/dealer/products" className="btn-primary">
            Back to Products
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <DealerHeader />

      <div className="container py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <aside className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-card p-6 sticky top-8">
              <nav className="space-y-2">
                <Link
                  href="/dealer/dashboard"
                  className="flex items-center space-x-3 px-4 py-3 text-gray-700 hover:bg-gray-50 rounded-xl"
                >
                  <Home className="h-5 w-5" />
                  <span>Dashboard</span>
                </Link>
                <Link
                  href="/dealer/products"
                  className="flex items-center space-x-3 px-4 py-3 bg-primary-50 text-primary-600 rounded-xl font-medium"
                >
                  <Package className="h-5 w-5" />
                  <span>Product Catalog</span>
                </Link>
                <Link
                  href="/dealer/billing"
                  className="flex items-center space-x-3 px-4 py-3 text-gray-700 hover:bg-gray-50 rounded-xl"
                >
                  <FileText className="h-5 w-5" />
                  <span>Billing</span>
                </Link>
                <div className="border-t border-gray-200 pt-4 mt-4">
                  <Link
                    href="/dealer/support"
                    className="flex items-center space-x-3 px-4 py-3 text-gray-700 hover:bg-gray-50 rounded-xl"
                  >
                    <HelpCircle className="h-5 w-5" />
                    <span>Help and Support</span>
                  </Link>
                </div>
              </nav>
            </div>
          </aside>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <div className="space-y-8">
              {/* Breadcrumbs */}
              <nav className="flex items-center space-x-2 text-sm text-gray-600">
                <Link href="/dealer/products" className="hover:text-primary-600">Shop</Link>
                <span>/</span>
                <span className="text-gray-900">Sukizyme</span>
              </nav>

              {/* Product Details */}
              <div className="bg-white rounded-2xl shadow-card p-8">
                <h1 className="text-3xl font-bold text-gray-900 mb-4">{product.name}</h1>
                <p className="text-lg text-gray-600 mb-6">{product.description}</p>

                {/* Product Images */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                  <div className="space-y-4">
                    <div className="aspect-square bg-gray-100 rounded-xl overflow-hidden">
                      {product.images && product.images[0] ? (
                        <Image
                          src={product.images[0]}
                          alt={product.name}
                          width={400}
                          height={400}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full bg-gray-200 flex items-center justify-center">
                          <Package className="h-16 w-16 text-gray-400" />
                        </div>
                      )}
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      {[1, 2, 3].map((i) => (
                        <div key={i} className="aspect-square bg-gray-100 rounded-lg overflow-hidden">
                          {product.images && product.images[i] ? (
                            <Image
                              src={product.images[i]}
                              alt={`${product.name} ${i}`}
                              width={120}
                              height={120}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <div className="w-full h-full bg-gray-200 flex items-center justify-center">
                              <Package className="h-8 w-8 text-gray-400" />
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-6">
                    {/* Video Section */}
                    <div className="aspect-video bg-gray-100 rounded-xl overflow-hidden relative">
                      <div className="absolute inset-0 flex items-center justify-center">
                        <button className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center hover:bg-white transition-colors">
                          <Play className="h-8 w-8 text-primary-600 ml-1" />
                        </button>
                      </div>
                    </div>

                    {/* Price and Actions */}
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-3xl font-bold text-primary-600">{formatPrice(product.price)}</span>
                        <span className="text-green-600 font-medium">In stock</span>
                      </div>

                      <div className="flex space-x-4">
                        <button className="flex-1 bg-primary-600 text-white py-3 px-6 rounded-xl font-semibold hover:bg-primary-700 transition-colors">
                          Add to Cart
                        </button>
                        <button className="flex-1 border border-primary-600 text-primary-600 py-3 px-6 rounded-xl font-semibold hover:bg-primary-50 transition-colors">
                          Buy Now
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Product Description */}
                <div className="space-y-6">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">Description</h3>
                    <p className="text-gray-700 leading-relaxed">
                      {product.description || 'Sukizyme Daily Probiotic is a premium supplement designed to support a healthy gut microbiome. Our formula combines 10 billion CFU of beneficial bacteria with prebiotic fiber to promote digestion, nutrient absorption, and overall wellness. Made with toxic-free, organic ingredients, Sukizyme is your daily dose of gut health.'}
                    </p>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">Benefits</h3>
                    <ul className="space-y-2 text-gray-700">
                      <li className="flex items-center">
                        <div className="w-2 h-2 bg-primary-600 rounded-full mr-3"></div>
                        Supports healthy digestion
                      </li>
                      <li className="flex items-center">
                        <div className="w-2 h-2 bg-primary-600 rounded-full mr-3"></div>
                        Enhances nutrient absorption
                      </li>
                      <li className="flex items-center">
                        <div className="w-2 h-2 bg-primary-600 rounded-full mr-3"></div>
                        Promotes overall wellness
                      </li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">Ingredients</h3>
                    <p className="text-gray-700 leading-relaxed">
                      Our probiotic blend includes Lactobacillus acidophilus, Bifidobacterium lactis, and prebiotic fiber from organic sources. All ingredients are toxic-free and carefully selected for their purity and efficacy.
                    </p>
                  </div>
                </div>

                {/* Customer Reviews */}
                <div className="border-t border-gray-200 pt-8">
                  <h3 className="text-xl font-semibold text-gray-900 mb-6">Customer Reviews</h3>
                  
                  <div className="flex items-center mb-6">
                    <div className="flex items-center mr-4">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className={`h-5 w-5 ${i < 4 ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} />
                      ))}
                    </div>
                    <span className="text-2xl font-bold text-gray-900">4.5</span>
                    <span className="text-gray-600 ml-2">out of 5</span>
                  </div>

                  <div className="space-y-2">
                    {[
                      { stars: 5, percentage: 40 },
                      { stars: 4, percentage: 30 },
                      { stars: 3, percentage: 20 },
                      { stars: 2, percentage: 10 },
                      { stars: 1, percentage: 0 }
                    ].map((rating) => (
                      <div key={rating.stars} className="flex items-center">
                        <span className="w-8 text-sm text-gray-600">{rating.stars}</span>
                        <Star className="h-4 w-4 text-yellow-400 fill-current mx-2" />
                        <div className="flex-1 bg-gray-200 rounded-full h-2 mx-2">
                          <div 
                            className="bg-yellow-400 h-2 rounded-full" 
                            style={{ width: `${rating.percentage}%` }}
                          ></div>
                        </div>
                        <span className="w-8 text-sm text-gray-600">{rating.percentage}%</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-16">
        <div className="container py-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex space-x-6 mb-4 md:mb-0">
              <Link href="/products" className="text-sm text-gray-600 hover:text-primary-600">Shop</Link>
              <Link href="/about" className="text-sm text-gray-600 hover:text-primary-600">About</Link>
              <Link href="/contact" className="text-sm text-gray-600 hover:text-primary-600">Contact</Link>
              <Link href="/privacy" className="text-sm text-gray-600 hover:text-primary-600">Privacy Policy</Link>
              <Link href="/terms" className="text-sm text-gray-600 hover:text-primary-600">Terms of Service</Link>
            </div>
            <div className="flex space-x-4">
              <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                <span className="text-white text-xs">f</span>
              </div>
              <div className="w-8 h-8 bg-blue-400 rounded-full flex items-center justify-center">
                <span className="text-white text-xs">t</span>
              </div>
              <div className="w-8 h-8 bg-pink-600 rounded-full flex items-center justify-center">
                <span className="text-white text-xs">i</span>
              </div>
            </div>
          </div>
          <div className="text-center mt-4">
            <p className="text-sm text-gray-500">
              ©2025 CareQ Healthcare Solutions. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
      <Footer />
    </div>
  );
}
