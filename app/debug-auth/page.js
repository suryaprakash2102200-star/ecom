'use client';

import { useState, useEffect } from 'react';

export default function DebugAuth() {
  const [token, setToken] = useState('');
  const [validationResult, setValidationResult] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Get current token from localStorage
    const currentToken = localStorage.getItem('token');
    setToken(currentToken || '');
  }, []);

  const clearToken = () => {
    localStorage.removeItem('token');
    setToken('');
    setValidationResult(null);
    alert('Token cleared! Please login again.');
  };

  const validateToken = async () => {
    if (!token) {
      alert('No token to validate');
      return;
    }

    setLoading(true);
    try {
      const response = await fetch('/api/auth/validate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ token }),
      });

      const data = await response.json();
      setValidationResult(data);
    } catch (error) {
      setValidationResult({ error: error.message });
    } finally {
      setLoading(false);
    }
  };

  const testCart = async () => {
    if (!token) {
      alert('No token available');
      return;
    }

    setLoading(true);
    try {
      const response = await fetch('/api/cart', {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });

      const data = await response.json();
      setValidationResult(data);
    } catch (error) {
      setValidationResult({ error: error.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container max-w-2xl mx-auto">
        <div className="bg-white rounded-lg shadow-md p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-6">Auth Debug Tool</h1>
          
          <div className="space-y-6">
            {/* Current Token */}
            <div className="border border-gray-200 rounded-lg p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Current Token</h2>
              <div className="bg-gray-100 p-4 rounded-lg mb-4">
                <code className="text-sm break-all">
                  {token || 'No token found'}
                </code>
              </div>
              <div className="flex space-x-4">
                <button
                  onClick={clearToken}
                  className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg font-semibold"
                >
                  Clear Token
                </button>
                <button
                  onClick={validateToken}
                  disabled={loading || !token}
                  className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white px-4 py-2 rounded-lg font-semibold"
                >
                  {loading ? 'Validating...' : 'Validate Token'}
                </button>
              </div>
            </div>

            {/* Test Cart */}
            <div className="border border-gray-200 rounded-lg p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Test Cart API</h2>
              <p className="text-gray-600 mb-4">
                Test if the cart API works with the current token.
              </p>
              <button
                onClick={testCart}
                disabled={loading || !token}
                className="bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white px-4 py-2 rounded-lg font-semibold"
              >
                {loading ? 'Testing...' : 'Test Cart'}
              </button>
            </div>

            {/* Results */}
            {validationResult && (
              <div className="border border-gray-200 rounded-lg p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Result</h2>
                <div className={`p-4 rounded-lg ${
                  validationResult.error 
                    ? 'bg-red-50 border border-red-200 text-red-800' 
                    : 'bg-green-50 border border-green-200 text-green-800'
                }`}>
                  <pre className="text-sm whitespace-pre-wrap">
                    {JSON.stringify(validationResult, null, 2)}
                  </pre>
                </div>
              </div>
            )}

            {/* Instructions */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-blue-900 mb-2">Instructions</h3>
              <ol className="text-blue-800 space-y-2">
                <li>1. <strong>Clear Token</strong> - Remove any old/invalid tokens</li>
                <li>2. <strong>Go to Login</strong> - <a href="/login" className="underline">Login Page</a></li>
                <li>3. <strong>Login Again</strong> - This will generate a new valid token</li>
                <li>4. <strong>Test Cart</strong> - Verify the cart API works</li>
                <li>5. <strong>Go to Cart</strong> - <a href="/cart" className="underline">Cart Page</a></li>
              </ol>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
