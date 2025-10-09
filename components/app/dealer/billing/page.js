'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import DealerHeader from '../../components/DealerHeader';
import Footer from '../../components/Footer';
import { Home, Package, FileText, HelpCircle, Calendar, Save, Download, Mail, ArrowLeft } from 'lucide-react';

export default function DealerBilling() {
  const [formData, setFormData] = useState({
    customerName: '',
    purchaseDate: '',
    totalItems: '',
    listedItems: '',
    totalAmount: '₹3,240.00',
    paymentMode: 'UPI'
  });
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      alert('Bill saved successfully!');
    }, 1000);
  };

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
                  className="flex items-center space-x-3 px-4 py-3 text-gray-700 hover:bg-gray-50 rounded-xl"
                >
                  <Package className="h-5 w-5" />
                  <span>Product Catalog</span>
                </Link>
                <Link
                  href="/dealer/billing"
                  className="flex items-center space-x-3 px-4 py-3 bg-primary-50 text-primary-600 rounded-xl font-medium"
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
              {/* Page Header */}
              <div>
                <h1 className="text-3xl font-bold text-gray-900 mb-2">Dealer Billing Details</h1>
                <p className="text-gray-600">Manage billing history and add new purchases for dealers.</p>
              </div>

              {/* Add New Bill Form */}
              <div className="bg-white rounded-2xl shadow-card p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Add New Bill</h2>
                
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Enter Customer's name
                      </label>
                      <input
                        type="text"
                        name="customerName"
                        value={formData.customerName}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500"
                        placeholder="Enter customer's name"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Date of Purchase
                      </label>
                      <div className="relative">
                        <input
                          type="date"
                          name="purchaseDate"
                          value={formData.purchaseDate}
                          onChange={handleChange}
                          className="w-full px-4 py-3 pr-10 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500"
                          required
                        />
                        <Calendar className="absolute right-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Total no. of items
                      </label>
                      <input
                        type="number"
                        name="totalItems"
                        value={formData.totalItems}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500"
                        placeholder="Enter number of items"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Listed Items
                      </label>
                      <select
                        name="listedItems"
                        value={formData.listedItems}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500"
                        required
                      >
                        <option value="">Select items</option>
                        <option value="Organic Hand Sanitizer">Organic Hand Sanitizer</option>
                        <option value="Natural Toothpaste">Natural Toothpaste</option>
                        <option value="Daily Probiotic">Daily Probiotic</option>
                        <option value="Eco-Friendly Soap">Eco-Friendly Soap</option>
                      </select>
                    </div>
                  </div>

                  {/* Total Amount */}
                  <div className="bg-gray-50 rounded-xl p-6">
                    <div className="flex justify-between items-center">
                      <span className="text-lg font-medium text-gray-700">Total amount</span>
                      <span className="text-2xl font-bold text-gray-900">{formData.totalAmount}</span>
                    </div>
                  </div>

                  {/* Payment Mode */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-4">
                      Payment mode
                    </label>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      {['UPI', 'Credit Card', 'Debit Card', 'Net Banking'].map((mode) => (
                        <button
                          key={mode}
                          type="button"
                          onClick={() => setFormData({...formData, paymentMode: mode})}
                          className={`py-3 px-4 rounded-xl border-2 transition-colors ${
                            formData.paymentMode === mode
                              ? 'border-primary-500 bg-primary-50 text-primary-700'
                              : 'border-gray-300 text-gray-700 hover:border-gray-400'
                          }`}
                        >
                          {mode}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-wrap gap-4">
                    <button
                      type="submit"
                      disabled={loading}
                      className="bg-primary-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 disabled:opacity-50 flex items-center space-x-2"
                    >
                      <Save className="h-5 w-5" />
                      <span>{loading ? 'Saving...' : 'Save Bill'}</span>
                    </button>

                    <button
                      type="button"
                      className="border border-primary-600 text-primary-600 px-6 py-3 rounded-xl font-semibold hover:bg-primary-50 focus:outline-none focus:ring-2 focus:ring-primary-500 flex items-center space-x-2"
                    >
                      <FileText className="h-5 w-5" />
                      <span>Generate Invoice</span>
                    </button>

                    <button
                      type="button"
                      className="border border-primary-600 text-primary-600 px-6 py-3 rounded-xl font-semibold hover:bg-primary-50 focus:outline-none focus:ring-2 focus:ring-primary-500 flex items-center space-x-2"
                    >
                      <Download className="h-5 w-5" />
                      <span>Download Invoice</span>
                    </button>

                    <button
                      type="button"
                      className="border border-primary-600 text-primary-600 px-6 py-3 rounded-xl font-semibold hover:bg-primary-50 focus:outline-none focus:ring-2 focus:ring-primary-500 flex items-center space-x-2"
                    >
                      <Mail className="h-5 w-5" />
                      <span>Send Email Invoice</span>
                    </button>

                    <Link
                      href="/dealer/dashboard"
                      className="border border-primary-600 text-primary-600 px-6 py-3 rounded-xl font-semibold hover:bg-primary-50 focus:outline-none focus:ring-2 focus:ring-primary-500 flex items-center space-x-2"
                    >
                      <ArrowLeft className="h-5 w-5" />
                      <span>Back to Dealer Profile</span>
                    </Link>
                  </div>
                </form>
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
