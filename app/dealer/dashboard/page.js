'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import DealerHeader from '../../components/DealerHeader';
import Footer from '../../components/Footer';
import { Home, Package, FileText, HelpCircle } from 'lucide-react';

export default function DealerDashboard() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');
    
    if (!token || !userData) {
      router.push('/dealer/login');
      return;
    }

    const user = JSON.parse(userData);
    if (user.role !== 'dealer') {
      router.push('/');
      return;
    }

    setUser(user);
    setLoading(false);
  }, [router]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary-600"></div>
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
                  className="flex items-center space-x-3 px-4 py-3 bg-primary-50 text-primary-600 rounded-xl font-medium"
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
              {/* Welcome Section */}
              <div className="bg-white rounded-2xl shadow-card p-8">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome, Arun</h1>
                <p className="text-gray-600 mb-6">Manage your dealer account and explore our product catalog.</p>
                
                {/* Subscription Status */}
                <div className="bg-green-50 border border-green-200 rounded-xl p-4 mb-6">
                  <div className="flex items-center">
                    <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                    <span className="text-green-800 font-medium">Active</span>
                  </div>
                  <p className="text-green-700 text-sm mt-1">
                    Your subscription is active and will renew on July 15, 2026.
                  </p>
                </div>

                {/* Quick Actions */}
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link
                    href="/dealer/products"
                    className="btn-primary flex items-center justify-center space-x-2"
                  >
                    <Package className="h-5 w-5" />
                    <span>Browse Products</span>
                  </Link>
                  <Link
                    href="/dealer/billing"
                    className="btn-secondary flex items-center justify-center space-x-2"
                  >
                    <FileText className="h-5 w-5" />
                    <span>View Billing</span>
                  </Link>
                </div>
              </div>

              {/* Profile Overview */}
              <div className="bg-white rounded-2xl shadow-card p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Profile Overview</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Dealer Information</h3>
                    <div className="space-y-3">
                      <div>
                        <span className="text-sm text-gray-600">Dealer ID:</span>
                        <span className="ml-2 font-medium text-gray-900">DLR-789456</span>
                      </div>
                      <div>
                        <span className="text-sm text-gray-600">Email:</span>
                        <span className="ml-2 font-medium text-gray-900">arunshiva@gmail.com</span>
                      </div>
                      <div>
                        <span className="text-sm text-gray-600">Phone:</span>
                        <span className="ml-2 font-medium text-gray-900">+91 9585667780</span>
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Product Showcase</h3>
                    <div className="bg-gray-100 rounded-xl p-4">
                      <div className="flex items-center justify-center h-32">
                        <div className="text-center">
                          <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-2">
                            <Package className="h-8 w-8 text-primary-600" />
                          </div>
                          <p className="text-sm text-gray-600">Product Catalog</p>
                        </div>
                      </div>
                    </div>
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
