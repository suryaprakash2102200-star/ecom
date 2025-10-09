'use client';

import Link from 'next/link';
import DealerHeader from '../../components/DealerHeader';
import Footer from '../../components/Footer';
import { ArrowRight, CheckCircle, Star, Users, TrendingUp, Shield, Building, Mail, Phone, MapPin } from 'lucide-react';

export default function DealerAccountGuide() {
  const steps = [
    {
      number: 1,
      title: 'Visit Registration Page',
      description: 'Go to the dealer registration page',
      action: 'Click "Create Dealer Account" button',
      icon: Building,
      color: 'blue'
    },
    {
      number: 2,
      title: 'Fill Personal Information',
      description: 'Provide your personal details',
      action: 'Enter name, email, and phone number',
      icon: Users,
      color: 'green'
    },
    {
      number: 3,
      title: 'Add Business Details',
      description: 'Tell us about your business',
      action: 'Enter business name, GST, and address',
      icon: Building,
      color: 'purple'
    },
    {
      number: 4,
      title: 'Create Secure Password',
      description: 'Set up account security',
      action: 'Choose a strong password',
      icon: Shield,
      color: 'red'
    },
    {
      number: 5,
      title: 'Account Created!',
      description: 'Welcome to CareQ Dealer Program',
      action: 'Access your dealer dashboard',
      icon: Star,
      color: 'yellow'
    }
  ];

  const requirements = [
    {
      icon: Mail,
      title: 'Valid Email Address',
      description: 'Required for account verification and communication'
    },
    {
      icon: Users,
      title: 'Personal Information',
      description: 'Full name and phone number for contact purposes'
    },
    {
      icon: Building,
      title: 'Business Details',
      description: 'Business name and billing address (GST optional)'
    },
    {
      icon: Shield,
      title: 'Secure Password',
      description: 'Minimum 6 characters for account security'
    }
  ];

  const benefits = [
    {
      icon: TrendingUp,
      title: 'Wholesale Pricing',
      description: 'Get competitive wholesale prices on all products'
    },
    {
      icon: Star,
      title: 'Premium Products',
      description: 'Access to exclusive healthcare and wellness products'
    },
    {
      icon: Users,
      title: 'Dedicated Support',
      description: '24/7 dealer support and business development assistance'
    },
    {
      icon: Building,
      title: 'Business Tools',
      description: 'Dealer dashboard with order management and analytics'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <DealerHeader />
      <main className="container py-12">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Complete Guide: Creating a Dealer Account</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Follow this step-by-step guide to create your dealer account and start selling with CareQ
            </p>
          </div>

          {/* Quick Start */}
          <div className="bg-gradient-to-r from-blue-600 to-green-600 rounded-2xl p-8 text-white mb-16">
            <div className="text-center">
              <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
              <p className="text-xl mb-8 opacity-90">
                Create your dealer account in just 5 minutes
              </p>
              <Link
                href="/create-dealer-account"
                className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-4 rounded-lg font-semibold transition-colors inline-flex items-center"
              >
                Create Dealer Account Now
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </div>
          </div>

          {/* Step by Step Process */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Step-by-Step Process</h2>
            <div className="space-y-8">
              {steps.map((step, index) => {
                const Icon = step.icon;
                const colorClasses = {
                  blue: 'bg-blue-100 text-blue-600',
                  green: 'bg-green-100 text-green-600',
                  purple: 'bg-purple-100 text-purple-600',
                  red: 'bg-red-100 text-red-600',
                  yellow: 'bg-yellow-100 text-yellow-600'
                };
                
                return (
                  <div key={step.number} className="flex items-start space-x-6">
                    <div className={`w-16 h-16 ${colorClasses[step.color]} rounded-full flex items-center justify-center flex-shrink-0`}>
                      <Icon className="h-8 w-8" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center mb-2">
                        <span className="text-2xl font-bold text-gray-900 mr-4">Step {step.number}</span>
                        <h3 className="text-xl font-semibold text-gray-900">{step.title}</h3>
                      </div>
                      <p className="text-gray-600 mb-2">{step.description}</p>
                      <p className="text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded-full inline-block">
                        {step.action}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Requirements */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">What You Need</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {requirements.map((req, index) => {
                const Icon = req.icon;
                return (
                  <div key={index} className="bg-white rounded-xl shadow-md p-6 text-center">
                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Icon className="h-6 w-6 text-blue-600" />
                    </div>
                    <h3 className="font-semibold text-gray-900 mb-2">{req.title}</h3>
                    <p className="text-gray-600 text-sm">{req.description}</p>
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
                  <div key={index} className="bg-white rounded-xl shadow-md p-6 text-center">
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

          {/* FAQ */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Frequently Asked Questions</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-white rounded-xl shadow-md p-6">
                <h3 className="font-semibold text-gray-900 mb-3">How long does approval take?</h3>
                <p className="text-gray-600">Dealer accounts are typically approved within 24-48 hours after submission.</p>
              </div>
              <div className="bg-white rounded-xl shadow-md p-6">
                <h3 className="font-semibold text-gray-900 mb-3">Do I need a GST number?</h3>
                <p className="text-gray-600">GST number is optional but recommended for business transactions and tax benefits.</p>
              </div>
              <div className="bg-white rounded-xl shadow-md p-6">
                <h3 className="font-semibold text-gray-900 mb-3">What are the minimum order requirements?</h3>
                <p className="text-gray-600">There are no minimum order requirements. You can order as little or as much as you need.</p>
              </div>
              <div className="bg-white rounded-xl shadow-md p-6">
                <h3 className="font-semibold text-gray-900 mb-3">What payment methods are accepted?</h3>
                <p className="text-gray-600">We accept all major payment methods including UPI, cards, net banking, and EMI options.</p>
              </div>
              <div className="bg-white rounded-xl shadow-md p-6">
                <h3 className="font-semibold text-gray-900 mb-3">Can I change my business details later?</h3>
                <p className="text-gray-600">Yes, you can update your business information anytime from your dealer dashboard.</p>
              </div>
              <div className="bg-white rounded-xl shadow-md p-6">
                <h3 className="font-semibold text-gray-900 mb-3">Is there any registration fee?</h3>
                <p className="text-gray-600">No, creating a dealer account is completely free. You only pay for the products you order.</p>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="text-center">
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Ready to Start Your Dealer Journey?</h2>
              <p className="text-xl text-gray-600 mb-8">
                Join thousands of successful dealers who trust CareQ for their business needs
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="/create-dealer-account"
                  className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold transition-colors inline-flex items-center justify-center"
                >
                  Create Dealer Account
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
                <Link
                  href="/dealer/login"
                  className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-8 py-4 rounded-lg font-semibold transition-colors inline-flex items-center justify-center"
                >
                  Already Have Account? Login
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
