'use client';

import { useState } from 'react';
import { CheckCircle, AlertCircle, Copy } from 'lucide-react';

export default function SetupPasswordReset() {
  const [copied, setCopied] = useState(false);

  const sqlCode = `-- Add password reset fields to users table
-- Run this SQL in your Supabase SQL editor

-- Add reset token fields to users table
ALTER TABLE users 
ADD COLUMN IF NOT EXISTS reset_token VARCHAR(255),
ADD COLUMN IF NOT EXISTS reset_token_expiry TIMESTAMP;

-- Create index for better performance
CREATE INDEX IF NOT EXISTS idx_users_reset_token ON users(reset_token);

-- Add comment for documentation
COMMENT ON COLUMN users.reset_token IS 'Token for password reset functionality';
COMMENT ON COLUMN users.reset_token_expiry IS 'Expiry time for password reset token';`;

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(sqlCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy: ', err);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container max-w-4xl mx-auto px-4">
        <div className="bg-white rounded-lg shadow-md p-8">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <AlertCircle className="h-8 w-8 text-blue-600" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Setup Password Reset</h1>
            <p className="text-gray-600">
              You need to run this SQL in your Supabase database to enable password reset functionality.
            </p>
          </div>

          <div className="space-y-6">
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
              <div className="flex items-start">
                <AlertCircle className="h-5 w-5 text-yellow-600 mt-0.5 mr-3 flex-shrink-0" />
                <div>
                  <h3 className="text-sm font-medium text-yellow-800">Database Update Required</h3>
                  <p className="text-sm text-yellow-700 mt-1">
                    The password reset feature requires additional database columns. Please run the SQL below in your Supabase SQL editor.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 rounded-lg p-4">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-medium text-gray-900">SQL Code to Run:</h3>
                <button
                  onClick={copyToClipboard}
                  className="flex items-center gap-2 px-3 py-1 bg-gray-200 hover:bg-gray-300 rounded text-sm font-medium transition-colors"
                >
                  <Copy className="h-4 w-4" />
                  {copied ? 'Copied!' : 'Copy'}
                </button>
              </div>
              <pre className="text-sm text-gray-800 overflow-x-auto">
                <code>{sqlCode}</code>
              </pre>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="flex items-start">
                <CheckCircle className="h-5 w-5 text-blue-600 mt-0.5 mr-3 flex-shrink-0" />
                <div>
                  <h3 className="text-sm font-medium text-blue-800">How to Run This SQL:</h3>
                  <ol className="text-sm text-blue-700 mt-1 space-y-1 list-decimal list-inside">
                    <li>Go to your Supabase dashboard</li>
                    <li>Navigate to the SQL Editor</li>
                    <li>Paste the SQL code above</li>
                    <li>Click "Run" to execute the query</li>
                    <li>Verify the columns were added successfully</li>
                  </ol>
                </div>
              </div>
            </div>

            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <div className="flex items-start">
                <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 mr-3 flex-shrink-0" />
                <div>
                  <h3 className="text-sm font-medium text-green-800">What This Does:</h3>
                  <ul className="text-sm text-green-700 mt-1 space-y-1 list-disc list-inside">
                    <li>Adds <code>reset_token</code> column to store password reset tokens</li>
                    <li>Adds <code>reset_token_expiry</code> column to store token expiration time</li>
                    <li>Creates an index for better performance on token lookups</li>
                    <li>Adds documentation comments to the columns</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="text-center">
              <a
                href="/forgot-password"
                className="inline-flex items-center px-6 py-3 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg transition-colors"
              >
                Test Forgot Password
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
