'use client';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function CheckoutSuccessPage() {
  const router = useRouter();

  useEffect(() => {
    // Redirect to login if not authenticated
    const userData = localStorage.getItem('user');
    if (!userData) {
      router.push('/login');
      return;
    }
  }, [router]);

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12">
      <div className="max-w-md w-full bg-white rounded-lg shadow-md p-8 text-center">
        {/* Success Icon */}
        <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-green-100 mb-6">
          <svg className="h-8 w-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>

        {/* Success Message */}
        <h1 className="text-2xl font-bold text-gray-900 mb-4">Order Placed Successfully!</h1>
        <p className="text-gray-600 mb-6">
          Thank you for choosing EcoThreads! Your eco-friendly order has been placed and you'll receive a confirmation email shortly.
        </p>

        {/* Order Details */}
        <div className="bg-green-50 border border-green-200 rounded-md p-4 mb-6">
          <h3 className="text-sm font-medium text-green-800 mb-2">What's Next?</h3>
          <ul className="text-sm text-green-700 space-y-1">
            <li>• You'll receive an order confirmation email</li>
            <li>• Your items will be prepared with care</li>
            <li>• You'll get tracking information once shipped</li>
            <li>• Estimated delivery: 3-5 business days</li>
          </ul>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3">
          <button
            onClick={() => router.push('/products')}
            className="w-full bg-green-600 text-white py-3 px-4 rounded-md font-medium hover:bg-green-700 transition-colors"
          >
            Continue Shopping
          </button>
          <button
            onClick={() => router.push('/')}
            className="w-full bg-gray-100 text-gray-700 py-3 px-4 rounded-md font-medium hover:bg-gray-200 transition-colors"
          >
            Back to Home
          </button>
        </div>

        {/* Eco Message */}
        <div className="mt-6 pt-6 border-t border-gray-200">
          <p className="text-sm text-green-600 font-medium">
            🌱 Thank you for supporting sustainable fashion!
          </p>
          <p className="text-xs text-gray-500 mt-1">
            Your purchase helps reduce environmental impact
          </p>
        </div>
      </div>
    </div>
  );
}
