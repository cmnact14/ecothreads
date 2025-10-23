'use client';

import Link from 'next/link';
import { useCart } from '@/contexts/CartContext';
import { useState, useEffect } from 'react';

export default function CartIcon() {
  const { getTotalItems, cartItems } = useCart();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [totalItems, setTotalItems] = useState(0);

  useEffect(() => {
    const userData = localStorage.getItem('user');
    setIsLoggedIn(!!userData);
    
    if (userData) {
      const items = getTotalItems();
      setTotalItems(items);
      console.log('CartIcon - User logged in, total items:', items);
    } else {
      setTotalItems(0);
      console.log('CartIcon - User not logged in');
    }
  }, [getTotalItems, cartItems]);

  // Debug logging
  console.log('CartIcon render - isLoggedIn:', isLoggedIn, 'totalItems:', totalItems, 'cartItems:', cartItems);

  // Show cart icon if user is logged in (even with 0 items for testing)
  if (!isLoggedIn) {
    return null;
  }

  return (
    <div className="flex items-center space-x-2">
      <Link
        href="/cart"
        className="relative bg-green-600 hover:bg-green-700 text-white p-2 rounded-full transition-colors duration-200 group"
        title="View Cart"
      >
        {/* Shopping Cart Icon */}
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.5 5M7 13l2.5 5m6-5v6a2 2 0 01-2 2H9a2 2 0 01-2-2v-6m8 0V9a2 2 0 00-2-2H9a2 2 0 00-2 2v4.01"
          />
        </svg>
        
        {/* Cart Item Count Badge */}
        {totalItems > 0 && (
          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold">
            {totalItems}
          </span>
        )}
        
        {/* Tooltip */}
        <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-1 bg-gray-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap">
          Cart ({totalItems} items)
        </div>
      </Link>
      <span className="text-xs text-gray-500">Cart Icon Test</span>
    </div>
  );
}
