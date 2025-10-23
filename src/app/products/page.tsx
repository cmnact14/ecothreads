'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import ProductCard from '@/components/ProductCard';
import { useCart } from '@/contexts/CartContext';
import { IProduct } from '@/models/Product';
import CartIcon from '@/components/CartIcon';

export default function Products() {
  const [user, setUser] = useState<any>(null);
  const [products, setProducts] = useState<IProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const { getTotalItems } = useCart();
  const router = useRouter();

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) {
      setUser(JSON.parse(userData));
      fetchProducts();
    } else {
      router.push('/login');
    }
  }, [router]);

  const fetchProducts = async () => {
    try {
      const response = await fetch('/api/admin/products');
      const data = await response.json();
      if (data.success) {
        setProducts(data.products);
      }
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    router.push('/');
  };

  if (!user) {
    return <div className="min-h-screen bg-green-50 flex items-center justify-center">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100">
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <Link href="/" className="text-2xl font-bold text-green-800">
                EcoThreads
              </Link>
            </div>
            
            <div className="flex items-center space-x-4">
              {/* Cart Icon */}
              <CartIcon />
              
              <span className="text-green-700">Welcome, {user.name}!</span>
              <button
                onClick={handleLogout}
                className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-md text-sm font-medium"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold text-green-800 mb-4">
            Welcome to EcoThreads, {user.name}!
          </h1>
          <p className="text-xl text-green-600 mb-8 max-w-2xl mx-auto">
            Discover our collection of eco-friendly clothing made from sustainable materials. 
            Every purchase helps protect our planet.
          </p>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-8">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-green-800 mb-8 text-center">
            Our Products
          </h2>
          
          {loading ? (
            <div className="text-center py-8">
              <div className="text-green-600">Loading products...</div>
            </div>
          ) : products.length === 0 ? (
            <div className="text-center py-8">
              <div className="text-green-600 mb-4">No products available</div>
              <p className="text-gray-600">Check back later for new eco-friendly products!</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((product) => (
                <ProductCard 
                  key={(product as any)._id.toString()} 
                  product={{
                    ...product,
                    id: (product as any)._id.toString()
                  }}
                />
              ))}
            </div>
          )}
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
