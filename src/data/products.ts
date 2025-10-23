export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  isEcoFriendly: boolean;
  materials: string[];
}

export const products: Product[] = [
  {
    id: '1',
    name: 'Organic Cotton T-Shirt',
    description: 'Soft, comfortable organic cotton t-shirt made from 100% sustainable materials.',
    price: 29.99,
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=300&h=300&fit=crop',
    category: 'Tops',
    isEcoFriendly: true,
    materials: ['Organic Cotton', 'Natural Dyes']
  },
  {
    id: '2',
    name: 'Recycled Denim Jeans',
    description: 'Stylish jeans made from recycled denim, reducing environmental impact.',
    price: 79.99,
    image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=300&h=300&fit=crop',
    category: 'Bottoms',
    isEcoFriendly: true,
    materials: ['Recycled Denim', 'Low-Impact Dyes']
  },
  {
    id: '3',
    name: 'Bamboo Fiber Hoodie',
    description: 'Cozy hoodie made from sustainable bamboo fiber with natural moisture-wicking properties.',
    price: 59.99,
    image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=300&h=300&fit=crop',
    category: 'Outerwear',
    isEcoFriendly: true,
    materials: ['Bamboo Fiber', 'Organic Cotton Lining']
  },
  {
    id: '4',
    name: 'Hemp Canvas Tote Bag',
    description: 'Durable tote bag made from hemp canvas, perfect for sustainable shopping.',
    price: 19.99,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=300&h=300&fit=crop',
    category: 'Accessories',
    isEcoFriendly: true,
    materials: ['Hemp Canvas', 'Natural Cotton Straps']
  },
  {
    id: '5',
    name: 'Linen Summer Dress',
    description: 'Lightweight and breathable linen dress perfect for warm weather.',
    price: 89.99,
    image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=300&h=300&fit=crop',
    category: 'Dresses',
    isEcoFriendly: true,
    materials: ['Flax Linen', 'Natural Dyes']
  },
  {
    id: '6',
    name: 'Recycled Plastic Jacket',
    description: 'Waterproof jacket made from recycled plastic bottles, keeping you dry and eco-conscious.',
    price: 129.99,
    image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=300&h=300&fit=crop',
    category: 'Outerwear',
    isEcoFriendly: true,
    materials: ['Recycled Plastic', 'Waterproof Membrane']
  }
];
