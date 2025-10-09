'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import DealerHeader from '../../components/DealerHeader';
import Footer from '../../components/Footer';
import { Check } from 'lucide-react';

export default function DealerSubscription() {
  const [selectedPlan, setSelectedPlan] = useState('monthly');
  const router = useRouter();

  const plans = [
    {
      id: 'monthly',
      name: 'Monthly',
      price: '₹149',
      period: '/month',
      features: [
        'Access to dealer portal',
        'Product catalog',
        'Marketing materials',
        'Customer support'
      ],
      popular: false
    },
    {
      id: 'yearly',
      name: 'Yearly',
      price: '₹1499',
      period: '/year',
      features: [
        'Access to dealer portal',
        'Product catalog',
        'Marketing materials',
        'Customer support',
        'Discounted pricing',
        'Priority support'
      ],
      popular: true
    }
  ];

  const handlePlanSelect = (planId) => {
    setSelectedPlan(planId);
  };

  const handleContinue = () => {
    router.push(`/dealer/subscription/details?plan=${selectedPlan}`);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <DealerHeader />

      {/* Main Content */}
      <div className="container py-16">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              CareQ Dealer Subscription Plans
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Choose a plan that fits your business needs and start selling our toxic-free, organic healthcare products.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {plans.map((plan) => (
              <div
                key={plan.id}
                className={`relative bg-white rounded-2xl shadow-card p-8 cursor-pointer transition-all duration-300 ${
                  selectedPlan === plan.id
                    ? 'ring-2 ring-primary-500 scale-105'
                    : 'hover:shadow-xl'
                }`}
                onClick={() => handlePlanSelect(plan.id)}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-primary-600 text-white px-4 py-1 rounded-full text-sm font-medium">
                      Best Value
                    </span>
                  </div>
                )}

                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                  <div className="flex items-baseline justify-center">
                    <span className="text-4xl font-bold text-primary-600">{plan.price}</span>
                    <span className="text-gray-600 ml-1">{plan.period}</span>
                  </div>
                </div>

                <div className="space-y-4 mb-8">
                  {plan.features.map((feature, index) => (
                    <div key={index} className="flex items-center">
                      <Check className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>

                <button
                  className={`w-full py-3 px-6 rounded-xl font-semibold transition-colors ${
                    selectedPlan === plan.id
                      ? 'bg-primary-600 text-white hover:bg-primary-700'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  Select {plan.name}
                </button>
              </div>
            ))}
          </div>

          <div className="text-center">
            <button
              onClick={handleContinue}
              disabled={!selectedPlan}
              className="bg-primary-600 text-white py-4 px-8 rounded-xl font-semibold text-lg hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Continue
            </button>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-16">
        <div className="container py-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex space-x-6 mb-4 md:mb-0">
              <Link href="/privacy" className="text-sm text-gray-600 hover:text-primary-600">Privacy Policy</Link>
              <span className="text-gray-300">|</span>
              <Link href="/terms" className="text-sm text-gray-600 hover:text-primary-600">Terms of Service</Link>
            </div>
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
