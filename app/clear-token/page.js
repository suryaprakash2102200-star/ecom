'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function ClearToken() {
  const router = useRouter();

  useEffect(() => {
    // Clear the token
    localStorage.removeItem('token');
    
    // Show alert
    alert('Token cleared! Redirecting to login page...');
    
    // Redirect to login
    router.push('/login');
  }, [router]);

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">Clearing Token...</h1>
        <p className="text-gray-600">Redirecting to login page...</p>
      </div>
    </div>
  );
}
