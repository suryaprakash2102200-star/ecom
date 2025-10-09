'use client';

import Link from 'next/link';
import DealerHeader from '../../components/DealerHeader';
import Footer from '../../components/Footer';
import { User, Building, Shield, CheckCircle, ArrowRight, Star, Users, TrendingUp, Truck } from 'lucide-react';

export default function HowToCreateDealerAccount() {
  const steps = [
    {
      number: 1,
      title: 'Personal Information',
      description: 'Provide your full name, email, and phone number',
      icon: User,
      details: ['Full name', 'Email address', 'Phone number']
    },
    {
      number: 2,
      title: 'Business Details',
      description: 'Tell us about your business',
      icon: Building,
      details: ['Business name', 'GST number (optional)', 'Billing address']
    },
    {
      number: 3,
      title: 'Account Security',
      description: 'Create a secure password',
      icon: Shield,
      details: ['Strong password', 'Password confirmation', 'Security requirements']
    }
  ];

  const benefits = [
    {
      icon: TrendingUp,
      title: 'Competitive Pricing',
      description: 'Get wholesale prices and maximize your profit margins'
    },
    {
      icon: Truck,
      title: 'Fast Delivery',
      description: 'Quick and reliable shipping to your location'
    },
    {
      icon: Users,
      title: 'Dedicated Support',
      description: '24/7 dealer support and business development assistance'
    },
    {
      icon: Star,
      title: 'Quality Products',
      description: 'Access to premium healthcare and wellness products'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <DealerHeader />
      <main className="container py-12">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">How to Create a Dealer Account</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Join our dealer network in just 3 simple steps and start selling premium healthcare products
            </p>
          </div>

          {/* Steps */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Registration Process</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {steps.map((step, index) => {
                const Icon = step.icon;
                return (
                  <div key={step.number} className="relative">
                    {/* Connection Line */}
                    {index < steps.length - 1 && (
                      <div className="hidden md:block absolute top-16 left-full w-full h-0.5 bg-blue-200 z-0" 
                           style={{ transform: 'translateX(-50%)' }} />
                    )}
                    
                    <div className="relative z-10 bg-white rounded-2xl shadow-lg p-8 text-center">
                      <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                        <Icon className="h-8 w-8 text-blue-600" />
                      </div>
                      <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-sm font-bold">
                        {step.number}
                      </div>
                      <h3 className="text-xl font-bold text-gray-900 mb-3">{step.title}</h3>
                      <p className="text-gray-600 mb-4">{step.description}</p>
                      <ul className="text-sm text-gray-500 space-y-1">
                        {step.details.map((detail, idx) => (
                          <li key={idx} className="flex items-center justify-center">
                            <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                            {detail}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Benefits */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Dealer Benefits</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {benefits.map((benefit, index) => {
                const Icon = benefit.icon;
                return (
                  <div key={index} className="bg-white rounded-xl shadow-md p-6 text-center hover:shadow-lg transition-shadow">
                    <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Icon className="h-6 w-6 text-green-600" />
                    </div>
                    <h3 className="font-semibold text-gray-900 mb-2">{benefit.title}</h3>
                    <p className="text-gray-600 text-sm">{benefit.description}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Requirements */}
          <div className="mb-16">
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">Requirements</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">What You Need:</h3>
                  <ul className="space-y-3">
                    <li className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">Valid email address</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">Business name and address</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">Phone number for contact</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">GST number (optional but recommended)</span>
                    </li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">What You Get:</h3>
                  <ul className="space-y-3">
                    <li className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">Wholesale pricing on all products</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">Dealer dashboard and tools</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">Marketing support and materials</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">Priority customer support</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="text-center">
            <div className="bg-gradient-to-r from-blue-600 to-green-600 rounded-2xl p-8 text-white">
              <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
              <p className="text-xl mb-8 opacity-90">
                Create your dealer account today and start your journey with CareQ
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="/create-dealer-account"
                  className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-4 rounded-lg font-semibold transition-colors inline-flex items-center justify-center"
                >
                  Create Dealer Account
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
                <Link
                  href="/dealer/login"
                  className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-blue-600 px-8 py-4 rounded-lg font-semibold transition-colors inline-flex items-center justify-center"
                >
                  Already Have Account? Login
                </Link>
              </div>
            </div>
          </div>

          {/* FAQ */}
          <div className="mt-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Frequently Asked Questions</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-white rounded-xl shadow-md p-6">
                <h3 className="font-semibold text-gray-900 mb-3">How long does approval take?</h3>
                <p className="text-gray-600">Dealer accounts are typically approved within 24-48 hours after submission.</p>
              </div>
              <div className="bg-white rounded-xl shadow-md p-6">
                <h3 className="font-semibold text-gray-900 mb-3">What are the minimum order requirements?</h3>
                <p className="text-gray-600">There are no minimum order requirements. You can order as little or as much as you need.</p>
              </div>
              <div className="bg-white rounded-xl shadow-md p-6">
                <h3 className="font-semibold text-gray-900 mb-3">Do I need a GST number?</h3>
                <p className="text-gray-600">GST number is optional but recommended for business transactions and tax benefits.</p>
              </div>
              <div className="bg-white rounded-xl shadow-md p-6">
                <h3 className="font-semibold text-gray-900 mb-3">What payment methods are accepted?</h3>
                <p className="text-gray-600">We accept all major payment methods including UPI, cards, net banking, and EMI options.</p>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
