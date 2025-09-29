'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ShoppingCart, Heart, Star } from 'lucide-react';
import toast from 'react-hot-toast';

export default function ProductGrid({ products, title = "Products" }) {
  const [loading, setLoading] = useState({});

  const addToCart = async (productId) => {
    const token = localStorage.getItem('token');
    if (!token) {
      toast.error('Please login to add items to cart');
      return;
    }

    setLoading(prev => ({ ...prev, [productId]: true }));

    try {
      const response = await fetch('/api/cart', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          product_id: productId,
          quantity: 1
        })
      });

      if (response.ok) {
        toast.success('Added to cart successfully');
        if (typeof window !== 'undefined') {
          window.dispatchEvent(new CustomEvent('cart:updated'));
        }
      } else {
        const error = await response.json();
        toast.error(error.error || 'Failed to add to cart');
      }
    } catch (error) {
      console.error('Error adding to cart:', error);
      toast.error('Failed to add to cart');
    } finally {
      setLoading(prev => ({ ...prev, [productId]: false }));
    }
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(price);
  };

  if (!products || products.length === 0) {
    return (
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">{title}</h2>
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No products found</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">{title}</h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((product) => (
            <div key={product.id} className="card hover:shadow-lg transition-shadow duration-300">
              <Link href={`/products/${product.id}`}>
                <div className="relative aspect-square mb-4 overflow-hidden rounded-lg">
                  {product.images && product.images.length > 0 ? (
                    <Image
                      src={product.images[0]}
                      alt={product.name}
                      fill
                      className="object-cover hover:scale-105 transition-transform duration-300"
                    />
                  ) : (
                    <div className="w-full h-full bg-gray-200 flex items-center justify-center">
                      <span className="text-gray-400">No Image</span>
                    </div>
                  )}
                  
                  {product.discount_price && (
                    <div className="absolute top-2 left-2 bg-red-500 text-white px-2 py-1 rounded text-sm font-medium">
                      {Math.round(((product.price - product.discount_price) / product.price) * 100)}% OFF
                    </div>
                  )}
                </div>
              </Link>

              <div className="space-y-2">
                <Link href={`/products/${product.id}`}>
                  <h3 className="font-semibold text-gray-900 hover:text-primary-600 line-clamp-2">
                    {product.name}
                  </h3>
                </Link>

                <div className="flex items-center space-x-1">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 ${
                          i < 4 ? 'text-yellow-400 fill-current' : 'text-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-sm text-gray-500">(4.0)</span>
                </div>

                <div className="flex items-center space-x-2">
                  <span className="text-lg font-bold text-primary-600">
                    {formatPrice(product.discount_price || product.price)}
                  </span>
                  {product.discount_price && (
                    <span className="text-sm text-gray-500 line-through">
                      {formatPrice(product.price)}
                    </span>
                  )}
                </div>

                <div className="flex items-center justify-between pt-2">
                  <button
                    onClick={() => addToCart(product.id)}
                    disabled={loading[product.id] || product.stock_quantity === 0}
                    className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-colors ${
                      product.stock_quantity === 0
                        ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                        : loading[product.id]
                        ? 'bg-primary-400 text-white cursor-not-allowed'
                        : 'bg-primary-600 hover:bg-primary-700 text-white'
                    }`}
                  >
                    {loading[product.id] ? (
                      <div className="spinner" />
                    ) : (
                      <ShoppingCart className="h-4 w-4" />
                    )}
                    <span>
                      {product.stock_quantity === 0 ? 'Out of Stock' : 'Add to Cart'}
                    </span>
                  </button>

                  <button
                    className={`p-2 transition-colors ${false ? 'text-red-500' : 'text-gray-400 hover:text-red-500'}`}
                    onClick={async (e) => {
                      e.preventDefault();
                      const token = localStorage.getItem('token');
                      if (!token) return toast.error('Login to use wishlist');
                      try {
                        const res = await fetch('/api/wishlist', { method: 'POST', headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` }, body: JSON.stringify({ product_id: product.id }) });
                        if (!res.ok) {
                          const err = await res.json();
                          return toast.error(err.error || 'Failed');
                        }
                        toast.success('Added to wishlist');
                      } catch (_) { toast.error('Failed'); }
                    }}
                  >
                    <Heart className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {products.length >= 8 && (
          <div className="text-center mt-12">
            <Link href="/products" className="btn-primary text-lg px-8 py-3">
              View All Products
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
