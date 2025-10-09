'use client';

import { useState } from 'react';
import { CheckCircle, AlertCircle, User, Mail, Phone, MapPin } from 'lucide-react';

export default function TestRegistration() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const testData = {
    name: "gokul",
    email: "gokulraj.ramesh22@outlook.com",
    password: "12345678",
    phone: "9090879009",
    address: "Samy Puram Colony",
    city: "Virudhunagar",
    state: "Tamil Nadu",
    pincode: "626123"
  };

  const testRegistration = async () => {
    setLoading(true);
    setResult(null);
    setError(null);

    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(testData),
      });

      const data = await response.json();

      if (response.ok) {
        setResult(data);
      } else {
        setError(data);
      }
    } catch (error) {
      setError({ error: 'Network error: ' + error.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container max-w-4xl mx-auto px-4">
        <div className="bg-white rounded-lg shadow-md p-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Test Registration API</h1>
            <p className="text-gray-600">Test the registration with your exact data</p>
          </div>

          {/* Test Data Display */}
          <div className="bg-gray-50 rounded-lg p-6 mb-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Test Data:</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-center">
                <User className="h-5 w-5 text-gray-400 mr-3" />
                <span className="font-medium">Name:</span>
                <span className="ml-2 text-gray-700">{testData.name}</span>
              </div>
              <div className="flex items-center">
                <Mail className="h-5 w-5 text-gray-400 mr-3" />
                <span className="font-medium">Email:</span>
                <span className="ml-2 text-gray-700">{testData.email}</span>
              </div>
              <div className="flex items-center">
                <Phone className="h-5 w-5 text-gray-400 mr-3" />
                <span className="font-medium">Phone:</span>
                <span className="ml-2 text-gray-700">{testData.phone}</span>
              </div>
              <div className="flex items-center">
                <MapPin className="h-5 w-5 text-gray-400 mr-3" />
                <span className="font-medium">Address:</span>
                <span className="ml-2 text-gray-700">{testData.address}</span>
              </div>
              <div className="flex items-center">
                <span className="font-medium">City:</span>
                <span className="ml-2 text-gray-700">{testData.city}</span>
              </div>
              <div className="flex items-center">
                <span className="font-medium">State:</span>
                <span className="ml-2 text-gray-700">{testData.state}</span>
              </div>
              <div className="flex items-center">
                <span className="font-medium">Pincode:</span>
                <span className="ml-2 text-gray-700">{testData.pincode}</span>
              </div>
            </div>
          </div>

          {/* Test Button */}
          <div className="text-center mb-8">
            <button
              onClick={testRegistration}
              disabled={loading}
              className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white px-8 py-3 rounded-lg font-semibold transition-colors"
            >
              {loading ? 'Testing...' : 'Test Registration'}
            </button>
          </div>

          {/* Results */}
          {result && (
            <div className="bg-green-50 border border-green-200 rounded-lg p-6 mb-6">
              <div className="flex items-center mb-4">
                <CheckCircle className="h-6 w-6 text-green-600 mr-3" />
                <h3 className="text-lg font-semibold text-green-800">Registration Successful!</h3>
              </div>
              <div className="space-y-2">
                <p className="text-green-700"><strong>Message:</strong> {result.message}</p>
                <p className="text-green-700"><strong>User ID:</strong> {result.user?.id}</p>
                <p className="text-green-700"><strong>Name:</strong> {result.user?.name}</p>
                <p className="text-green-700"><strong>Email:</strong> {result.user?.email}</p>
                <p className="text-green-700"><strong>Role:</strong> {result.user?.role}</p>
                <p className="text-green-700"><strong>Token:</strong> {result.token ? 'Generated ✓' : 'Not generated'}</p>
              </div>
            </div>
          )}

          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-6 mb-6">
              <div className="flex items-center mb-4">
                <AlertCircle className="h-6 w-6 text-red-600 mr-3" />
                <h3 className="text-lg font-semibold text-red-800">Registration Failed</h3>
              </div>
              <div className="space-y-2">
                <p className="text-red-700"><strong>Error:</strong> {error.error}</p>
                {error.details && (
                  <p className="text-red-700"><strong>Details:</strong> {error.details}</p>
                )}
              </div>
            </div>
          )}

          {/* API Request/Response */}
          <div className="bg-gray-50 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">API Details:</h3>
            <div className="space-y-4">
              <div>
                <h4 className="font-medium text-gray-700 mb-2">Request URL:</h4>
                <code className="bg-gray-200 px-2 py-1 rounded text-sm">POST /api/auth/register</code>
              </div>
              <div>
                <h4 className="font-medium text-gray-700 mb-2">Request Body:</h4>
                <pre className="bg-gray-200 p-3 rounded text-sm overflow-x-auto">
                  {JSON.stringify(testData, null, 2)}
                </pre>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
