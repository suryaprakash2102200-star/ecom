'use client';

import { useEffect, useState } from 'react';
import { Star, Play, Heart, Shield, Zap, Quote } from 'lucide-react';

export default function TestimonialsCarousel() {
  const [items, setItems] = useState([]);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch('/api/testimonials');
        const data = await res.json();
        setItems(data.testimonials || []);
      } catch (_) {}
    })();
  }, []);

  useEffect(() => {
    if (items.length === 0) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % items.length), 5000);
    return () => clearInterval(id);
  }, [items]);

  if (items.length === 0) return null;
  const t = items[index];

  return (
    <section className="py-20 bg-gradient-to-br from-neutral-50 to-primary-50">
      <div className="container">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-neutral-900 mb-4">
            Trusted by Healthcare Professionals
          </h2>
          <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
            See what doctors, nurses, and healthcare workers say about our products and services
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="card-wellness">
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-primary-500 to-primary-600 rounded-full flex items-center justify-center mx-auto mb-8">
                <Quote className="h-10 w-10 text-white" />
              </div>
              
              <blockquote className="text-2xl md:text-3xl text-neutral-800 mb-8 leading-relaxed font-medium">
                "{t.body || t.content}"
              </blockquote>
              
              <div className="flex justify-center mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-6 w-6 text-warning-500 fill-current" />
                ))}
              </div>
              
              <div className="flex items-center justify-center mb-8">
                <div className="w-20 h-20 bg-gradient-to-br from-primary-100 to-primary-200 rounded-full flex items-center justify-center mr-6">
                  <span className="text-3xl font-bold text-primary-700">
                    {t.customer_name?.charAt(0) || 'C'}
                  </span>
                </div>
                <div className="text-left">
                  <h4 className="text-2xl font-bold text-neutral-900">
                    {t.customer_name || 'Anonymous'}
                  </h4>
                  <p className="text-lg text-neutral-600">
                    {t.location || 'Verified Healthcare Professional'}
                  </p>
                  <div className="flex items-center gap-2 mt-2">
                    <Shield className="h-4 w-4 text-success-600" />
                    <span className="text-sm text-success-600 font-medium">Verified Professional</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Trust indicators */}
          <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-success-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="h-8 w-8 text-success-600" />
              </div>
              <h4 className="text-xl font-semibold text-neutral-900 mb-2">10,000+ Happy Customers</h4>
              <p className="text-neutral-600">Healthcare professionals trust our products</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8 text-primary-600" />
              </div>
              <h4 className="text-xl font-semibold text-neutral-900 mb-2">Certified Quality</h4>
              <p className="text-neutral-600">All products meet healthcare standards</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-accent-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Zap className="h-8 w-8 text-accent-600" />
              </div>
              <h4 className="text-xl font-semibold text-neutral-900 mb-2">Fast Delivery</h4>
              <p className="text-neutral-600">Same-day delivery for urgent needs</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


