import connectDB from '@/lib/mongodb';
import Product from '@/models/Product';

const sampleProducts = [
  {
    name: 'Organic Cotton T-Shirt',
    description: 'Soft, comfortable organic cotton t-shirt made from 100% sustainable materials.',
    price: 29.99,
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=300&h=300&fit=crop',
    category: 'Tops',
    isEcoFriendly: true,
    materials: ['Organic Cotton', 'Natural Dyes'],
    stock: 50,
    isActive: true,
  },
  {
    name: 'Recycled Denim Jeans',
    description: 'Stylish jeans made from recycled denim, reducing environmental impact.',
    price: 79.99,
    image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=300&h=300&fit=crop',
    category: 'Bottoms',
    isEcoFriendly: true,
    materials: ['Recycled Denim', 'Low-Impact Dyes'],
    stock: 30,
    isActive: true,
  },
  {
    name: 'Bamboo Fiber Hoodie',
    description: 'Cozy hoodie made from sustainable bamboo fiber with natural moisture-wicking properties.',
    price: 59.99,
    image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=300&h=300&fit=crop',
    category: 'Outerwear',
    isEcoFriendly: true,
    materials: ['Bamboo Fiber', 'Organic Cotton Lining'],
    stock: 25,
    isActive: true,
  },
  {
    name: 'Hemp Canvas Tote Bag',
    description: 'Durable tote bag made from hemp canvas, perfect for sustainable shopping.',
    price: 19.99,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=300&h=300&fit=crop',
    category: 'Accessories',
    isEcoFriendly: true,
    materials: ['Hemp Canvas', 'Natural Cotton Straps'],
    stock: 100,
    isActive: true,
  },
  {
    name: 'Linen Summer Dress',
    description: 'Lightweight and breathable linen dress perfect for warm weather.',
    price: 89.99,
    image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=300&h=300&fit=crop',
    category: 'Dresses',
    isEcoFriendly: true,
    materials: ['Flax Linen', 'Natural Dyes'],
    stock: 20,
    isActive: true,
  },
  {
    name: 'Recycled Plastic Jacket',
    description: 'Waterproof jacket made from recycled plastic bottles, keeping you dry and eco-conscious.',
    price: 129.99,
    image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=300&h=300&fit=crop',
    category: 'Outerwear',
    isEcoFriendly: true,
    materials: ['Recycled Plastic', 'Waterproof Membrane'],
    stock: 15,
    isActive: true,
  }
];

async function seedProducts() {
  try {
    await connectDB();
    
    // Clear existing products
    await Product.deleteMany({});
    console.log('🗑️  Cleared existing products');
    
    // Insert sample products
    const products = await Product.insertMany(sampleProducts);
    console.log(`✅ Successfully seeded ${products.length} products`);
    
    console.log('\n📦 Seeded Products:');
    products.forEach((product, index) => {
      console.log(`${index + 1}. ${product.name} - $${product.price}`);
    });
    
  } catch (error) {
    console.error('❌ Error seeding products:', error);
  } finally {
    process.exit(0);
  }
}

seedProducts();
