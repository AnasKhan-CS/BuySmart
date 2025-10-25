export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
  unit: string;
  description: string;
}

export const products: Product[] = [
  // Fruits & Vegetables
  {
    id: '1',
    name: 'Fresh Bananas',
    price: 2.99,
    image: 'https://images.unsplash.com/photo-1603833665858-e61d17a86224?w=400&h=400&fit=crop',
    category: 'Fruits & Vegetables',
    unit: 'per bunch',
    description: 'Fresh organic bananas'
  },
  {
    id: '2',
    name: 'Red Apples',
    price: 4.99,
    image: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=400&h=400&fit=crop',
    category: 'Fruits & Vegetables',
    unit: 'per lb',
    description: 'Crisp and sweet red apples'
  },
  {
    id: '3',
    name: 'Fresh Spinach',
    price: 3.49,
    image: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=400&h=400&fit=crop',
    category: 'Fruits & Vegetables',
    unit: 'per bunch',
    description: 'Organic baby spinach'
  },
  {
    id: '4',
    name: 'Cherry Tomatoes',
    price: 3.99,
    image: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=400&h=400&fit=crop',
    category: 'Fruits & Vegetables',
    unit: 'per pack',
    description: 'Sweet cherry tomatoes'
  },
  
  // Dairy & Eggs
  {
    id: '5',
    name: 'Whole Milk',
    price: 4.29,
    image: 'https://images.unsplash.com/photo-1563636619-e9143da7973b?w=400&h=400&fit=crop',
    category: 'Dairy & Eggs',
    unit: 'per gallon',
    description: 'Fresh whole milk'
  },
  {
    id: '6',
    name: 'Free Range Eggs',
    price: 5.99,
    image: 'https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=400&h=400&fit=crop',
    category: 'Dairy & Eggs',
    unit: 'per dozen',
    description: 'Farm fresh eggs'
  },
  {
    id: '7',
    name: 'Greek Yogurt',
    price: 6.49,
    image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400&h=400&fit=crop',
    category: 'Dairy & Eggs',
    unit: 'per pack',
    description: 'Creamy Greek yogurt'
  },
  
  // Bakery
  {
    id: '8',
    name: 'Whole Wheat Bread',
    price: 3.99,
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&h=400&fit=crop',
    category: 'Bakery',
    unit: 'per loaf',
    description: 'Fresh baked whole wheat'
  },
  {
    id: '9',
    name: 'Croissants',
    price: 5.99,
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400&h=400&fit=crop',
    category: 'Bakery',
    unit: 'pack of 6',
    description: 'Buttery French croissants'
  },
  
  // Meat & Seafood
  {
    id: '10',
    name: 'Chicken Breast',
    price: 8.99,
    image: 'https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=400&h=400&fit=crop',
    category: 'Meat & Seafood',
    unit: 'per lb',
    description: 'Fresh boneless chicken'
  },
  {
    id: '11',
    name: 'Atlantic Salmon',
    price: 12.99,
    image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=400&h=400&fit=crop',
    category: 'Meat & Seafood',
    unit: 'per lb',
    description: 'Wild caught salmon'
  },
  
  // Pantry
  {
    id: '12',
    name: 'Pasta',
    price: 2.49,
    image: 'https://images.unsplash.com/photo-1551462147-ff29053bfc14?w=400&h=400&fit=crop',
    category: 'Pantry',
    unit: 'per box',
    description: 'Italian pasta'
  },
  {
    id: '13',
    name: 'Olive Oil',
    price: 9.99,
    image: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=400&h=400&fit=crop',
    category: 'Pantry',
    unit: 'per bottle',
    description: 'Extra virgin olive oil'
  },
  {
    id: '14',
    name: 'Basmati Rice',
    price: 7.99,
    image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400&h=400&fit=crop',
    category: 'Pantry',
    unit: 'per 5lb bag',
    description: 'Premium basmati rice'
  },
  
  // Beverages
  {
    id: '15',
    name: 'Orange Juice',
    price: 5.49,
    image: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=400&h=400&fit=crop',
    category: 'Beverages',
    unit: 'per carton',
    description: 'Fresh squeezed OJ'
  },
  {
    id: '16',
    name: 'Sparkling Water',
    price: 4.99,
    image: 'https://images.unsplash.com/photo-1523362628745-0c100150b504?w=400&h=400&fit=crop',
    category: 'Beverages',
    unit: 'pack of 12',
    description: 'Refreshing sparkling water'
  }
];

export const categories = [
  'All',
  'Fruits & Vegetables',
  'Dairy & Eggs',
  'Bakery',
  'Meat & Seafood',
  'Pantry',
  'Beverages'
];
