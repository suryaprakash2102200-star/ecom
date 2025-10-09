'use client';

import { useState } from 'react';

export default function DatabaseSetup() {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const setupOffersTable = async () => {
    setLoading(true);
    setMessage('');

    try {
      const response = await fetch('/api/setup/offers', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      const data = await response.json();

      if (response.ok) {
        setMessage('✅ Offers table created successfully!');
      } else {
        setMessage(`❌ Error: ${data.error}`);
      }
    } catch (error) {
      setMessage(`❌ Error: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  const fixMissingImages = async () => {
    setLoading(true);
    setMessage('');

    try {
      const response = await fetch('/api/fix-images', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      const data = await response.json();

      if (response.ok) {
        setMessage(`✅ Fixed ${data.updatedProducts} products with missing images!`);
      } else {
        setMessage(`❌ Error: ${data.error}`);
      }
    } catch (error) {
      setMessage(`❌ Error: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container max-w-2xl mx-auto">
        <div className="bg-white rounded-lg shadow-md p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-6">Database Setup</h1>
          
          <div className="space-y-6">
            <div className="border border-gray-200 rounded-lg p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Offers Table Setup</h2>
              <p className="text-gray-600 mb-4">
                This will create the offers table and insert sample festival/seasonal offers.
              </p>
              
              <button
                onClick={setupOffersTable}
                disabled={loading}
                className="bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
              >
                {loading ? 'Setting up...' : 'Create Offers Table'}
              </button>
            </div>

            <div className="border border-gray-200 rounded-lg p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Fix Missing Images</h2>
              <p className="text-gray-600 mb-4">
                This will fix products with missing image URLs that are causing errors.
              </p>
              
              <button
                onClick={fixMissingImages}
                disabled={loading}
                className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
              >
                {loading ? 'Fixing...' : 'Fix Missing Images'}
              </button>
            </div>

            {message && (
              <div className={`p-4 rounded-lg ${
                message.includes('✅') 
                  ? 'bg-green-50 border border-green-200 text-green-800' 
                  : 'bg-red-50 border border-red-200 text-red-800'
              }`}>
                {message}
              </div>
            )}

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-blue-900 mb-2">Manual Setup (Alternative)</h3>
              <p className="text-blue-800 mb-4">
                You can also run the SQL manually in your Supabase dashboard:
              </p>
              <ol className="text-blue-800 space-y-2">
                <li>1. Go to your Supabase Dashboard</li>
                <li>2. Navigate to SQL Editor</li>
                <li>3. Copy the SQL from <code className="bg-blue-100 px-2 py-1 rounded">lib/offers-schema.sql</code></li>
                <li>4. Paste and run the SQL</li>
              </ol>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
