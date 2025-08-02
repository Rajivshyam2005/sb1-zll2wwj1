import { Product } from '../types';

export const products: Product[] = [
  // Shirts
  {
    id: '1',
    name: 'Premium Cotton Dress Shirt',
    price: 2499,
    originalPrice: 3299,
    image: 'https://images.pexels.com/photos/996329/pexels-photo-996329.jpeg?auto=compress&cs=tinysrgb&w=400',
    images: [
      'https://images.pexels.com/photos/996329/pexels-photo-996329.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1043474/pexels-photo-1043474.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    category: 'shirts',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['White', 'Blue', 'Black'],
    description: 'Classic dress shirt made from premium cotton with a modern fit.',
    features: ['100% Cotton', 'Non-iron finish', 'Button-down collar', 'Machine washable'],
    inStock: true,
    rating: 4.5,
    reviews: 124
  },
  {
    id: '2',
    name: 'Casual Linen Shirt',
    price: 1899,
    image: 'https://images.pexels.com/photos/1183266/pexels-photo-1183266.jpeg?auto=compress&cs=tinysrgb&w=400',
    images: [
      'https://images.pexels.com/photos/1183266/pexels-photo-1183266.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    category: 'shirts',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Beige', 'White', 'Navy'],
    description: 'Lightweight linen shirt perfect for casual occasions.',
    features: ['100% Linen', 'Breathable fabric', 'Relaxed fit', 'Short sleeve'],
    inStock: true,
    rating: 4.3,
    reviews: 89
  },
  {
    id: '3',
    name: 'Formal Business Shirt',
    price: 2799,
    image: 'https://images.pexels.com/photos/1043474/pexels-photo-1043474.jpeg?auto=compress&cs=tinysrgb&w=400',
    images: [
      'https://images.pexels.com/photos/1043474/pexels-photo-1043474.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    category: 'shirts',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['White', 'Light Blue', 'Pink'],
    description: 'Professional business shirt with French cuffs.',
    features: ['French cuffs', 'Spread collar', 'Slim fit', 'Wrinkle resistant'],
    inStock: true,
    rating: 4.7,
    reviews: 156
  },
  
  // Pants
  {
    id: '4',
    name: 'Classic Chino Pants',
    price: 2199,
    originalPrice: 2799,
    image: 'https://images.pexels.com/photos/1598505/pexels-photo-1598505.jpeg?auto=compress&cs=tinysrgb&w=400',
    images: [
      'https://images.pexels.com/photos/1598505/pexels-photo-1598505.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    category: 'pants',
    sizes: ['28', '30', '32', '34', '36', '38'],
    colors: ['Khaki', 'Navy', 'Black', 'Olive'],
    description: 'Versatile chino pants suitable for both casual and semi-formal occasions.',
    features: ['Stretch cotton blend', 'Tapered fit', 'Five-pocket design', 'Machine washable'],
    inStock: true,
    rating: 4.4,
    reviews: 203
  },
  {
    id: '5',
    name: 'Formal Dress Trousers',
    price: 3599,
    image: 'https://images.pexels.com/photos/1240892/pexels-photo-1240892.jpeg?auto=compress&cs=tinysrgb&w=400',
    images: [
      'https://images.pexels.com/photos/1240892/pexels-photo-1240892.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    category: 'pants',
    sizes: ['30', '32', '34', '36', '38', '40'],
    colors: ['Black', 'Charcoal', 'Navy'],
    description: 'Premium dress trousers for formal occasions.',
    features: ['Wool blend', 'Flat front', 'Dry clean only', 'Tailored fit'],
    inStock: true,
    rating: 4.6,
    reviews: 87
  },
  {
    id: '6',
    name: 'Casual Jeans',
    price: 2499,
    image: 'https://images.pexels.com/photos/1598507/pexels-photo-1598507.jpeg?auto=compress&cs=tinysrgb&w=400',
    images: [
      'https://images.pexels.com/photos/1598507/pexels-photo-1598507.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    category: 'pants',
    sizes: ['28', '30', '32', '34', '36', '38'],
    colors: ['Dark Blue', 'Light Blue', 'Black'],
    description: 'Comfortable straight-fit jeans for everyday wear.',
    features: ['Premium denim', 'Straight fit', 'Five-pocket style', 'Fade resistant'],
    inStock: false,
    rating: 4.2,
    reviews: 145
  },

  // Watches
  {
    id: '7',
    name: 'Classic Leather Watch',
    price: 8999,
    originalPrice: 11999,
    image: 'https://images.pexels.com/photos/277390/pexels-photo-277390.jpeg?auto=compress&cs=tinysrgb&w=400',
    images: [
      'https://images.pexels.com/photos/277390/pexels-photo-277390.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    category: 'watches',
    sizes: ['One Size'],
    colors: ['Brown', 'Black'],
    description: 'Elegant leather strap watch with Swiss movement.',
    features: ['Swiss quartz movement', 'Genuine leather band', 'Water resistant', 'Scratch resistant crystal'],
    inStock: true,
    rating: 4.8,
    reviews: 267
  },
  {
    id: '8',
    name: 'Sport Chronograph',
    price: 12999,
    image: 'https://images.pexels.com/photos/1697214/pexels-photo-1697214.jpeg?auto=compress&cs=tinysrgb&w=400',
    images: [
      'https://images.pexels.com/photos/1697214/pexels-photo-1697214.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    category: 'watches',
    sizes: ['One Size'],
    colors: ['Silver', 'Black', 'Blue'],
    description: 'Professional sport watch with chronograph functionality.',
    features: ['Chronograph function', 'Stainless steel case', '100m water resistant', 'Anti-reflective coating'],
    inStock: true,
    rating: 4.6,
    reviews: 156
  },
  {
    id: '9',
    name: 'Minimalist Digital Watch',
    price: 5999,
    image: 'https://images.pexels.com/photos/1697215/pexels-photo-1697215.jpeg?auto=compress&cs=tinysrgb&w=400',
    images: [
      'https://images.pexels.com/photos/1697215/pexels-photo-1697215.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    category: 'watches',
    sizes: ['One Size'],
    colors: ['White', 'Black', 'Rose Gold'],
    description: 'Modern minimalist watch with digital display.',
    features: ['Digital display', 'Silicone band', 'Long battery life', 'Lightweight design'],
    inStock: true,
    rating: 4.3,
    reviews: 98
  }
];