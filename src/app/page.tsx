'use client';

import Link from "next/link";
import { products } from "@/data/products";
import ProductCard from "@/components/ProductCard";
import { useCart } from "@/contexts/CartContext";
import CartIcon from "@/components/CartIcon";

export default function Home() {
  const { getTotalItems } = useCart();

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-green-800">
                EcoThreads
              </h1>
              <p className="text-green-600">Sustainable Fashion for a Better Tomorrow</p>
            </div>
            
            <div className="flex items-center space-x-4">
              {/* Cart Icon */}
              <CartIcon />
              
              <div className="flex flex-col sm:flex-row gap-2">
                <Link
                  href="/login"
                  className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors duration-200 text-sm"
                >
                  Login
                </Link>
                <Link
                  href="/register"
                  className="bg-white hover:bg-green-50 text-green-600 font-semibold py-2 px-4 rounded-lg border-2 border-green-600 transition-colors duration-200 text-sm"
                >
                  Register
                </Link>
              </div>
            </div>
          </div>
          
          <div className="mt-4 text-center">
            <Link
              href="/admin/register"
              className="text-green-600 hover:text-green-800 underline text-sm"
            >
              Admin Sign Up
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-green-800 mb-4">
            Discover Sustainable Fashion
          </h2>
          <p className="text-xl text-green-600 mb-8 max-w-2xl mx-auto">
            Shop our collection of eco-friendly clothing made from sustainable materials. 
            Every purchase helps protect our planet.
          </p>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-8">
        <div className="container mx-auto px-4">
          <h3 className="text-2xl font-bold text-green-800 mb-8 text-center">
            Our Products
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-green-800 text-white py-8 mt-16">
        <div className="container mx-auto px-4 text-center">
          <p className="text-green-200">
            © 2024 EcoThreads. Making sustainable fashion accessible to everyone.
          </p>
        </div>
      </footer>
    </div>
  );
}
