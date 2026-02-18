export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  compareAtPrice?: number;
  images: string[];
  category: string;
  tags: string[];
  stock: number;
  rating: number;
  reviews: number;
  featured: boolean;
  newArrival?: boolean;
  bestSeller?: boolean;
  createdAt: string;
  sku: string;
  variants?: { name: string; options: string[] }[];
  specifications?: { key: string; value: string }[];
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedVariants?: Record<string, string>;
}

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  customer: Customer;
  date: string;
  shippingAddress: string;
  paymentMethod: string;
  paymentScreenshot?: string;
  paymentVerified?: boolean;
  invoiceGenerated?: boolean;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  orders: number;
  totalSpent: number;
  joinDate: string;
  avatar: string;
}

export const CURRENCY = 'PKR';
export const CURRENCY_SYMBOL = 'Rs.';

export function formatPrice(price: number): string {
  return `${CURRENCY_SYMBOL} ${price.toLocaleString('en-PK')}`;
}

export const categories = [
  'Electronics', 'Clothing', 'Home & Garden', 'Sports', 'Books', 'Beauty', 'Toys', 'Accessories'
];

export const sliderImages = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=1400&h=500&fit=crop',
    title: 'Mega Summer Sale',
    subtitle: 'Up to 70% Off on All Items',
    cta: 'Shop Now',
    gradient: 'from-purple-900/80 to-indigo-900/80',
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1400&h=500&fit=crop',
    title: 'New Arrivals 2024',
    subtitle: 'Discover the Latest Trends in Fashion & Tech',
    cta: 'Explore Collection',
    gradient: 'from-emerald-900/80 to-teal-900/80',
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=1400&h=500&fit=crop',
    title: 'Premium Quality Products',
    subtitle: 'Free Delivery on Orders Above Rs. 5,000',
    cta: 'Browse Products',
    gradient: 'from-rose-900/80 to-pink-900/80',
  },
  {
    id: 4,
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1400&h=500&fit=crop',
    title: 'Exclusive Deals',
    subtitle: 'Save Big with Our Flash Sales & Discount Codes',
    cta: 'View Deals',
    gradient: 'from-amber-900/80 to-orange-900/80',
  },
];

export const products: Product[] = [
  {
    id: '1', name: 'Wireless Noise-Cancelling Headphones', description: 'Premium wireless headphones with active noise cancellation, 30-hour battery life, and premium audio quality. Features Bluetooth 5.0, comfortable over-ear design, and built-in microphone for calls. Perfect for music lovers and professionals alike.', price: 45999, compareAtPrice: 59999, images: ['https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&h=600&fit=crop'], category: 'Electronics', tags: ['wireless', 'audio', 'noise-cancelling'], stock: 45, rating: 4.8, reviews: 234, featured: true, newArrival: true, createdAt: '2024-01-15', sku: 'WH-1000XM5',
    variants: [{ name: 'Color', options: ['Black', 'Silver', 'Blue'] }],
    specifications: [{ key: 'Battery Life', value: '30 hours' }, { key: 'Bluetooth', value: '5.0' }, { key: 'Weight', value: '254g' }, { key: 'Driver Size', value: '40mm' }]
  },
  {
    id: '2', name: 'Smart Fitness Watch Pro', description: 'Advanced fitness tracker with GPS, heart rate monitor, sleep tracking, and 14-day battery life. Water-resistant up to 50m with AMOLED display. Track your health and fitness goals with precision.', price: 38499, compareAtPrice: 49999, images: ['https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&h=600&fit=crop'], category: 'Electronics', tags: ['smart watch', 'fitness', 'gps'], stock: 78, rating: 4.6, reviews: 189, featured: true, bestSeller: true, createdAt: '2024-02-01', sku: 'FW-PRO-2',
    variants: [{ name: 'Size', options: ['40mm', '44mm'] }, { name: 'Color', options: ['Black', 'Rose Gold'] }],
    specifications: [{ key: 'Display', value: 'AMOLED' }, { key: 'Battery', value: '14 days' }, { key: 'Water Resistance', value: '50m' }]
  },
  {
    id: '3', name: 'Organic Cotton T-Shirt', description: 'Ultra-soft organic cotton t-shirt made from 100% sustainable materials. Pre-shrunk, breathable, and perfect for everyday wear. Available in multiple colors and sizes.', price: 2999, images: ['https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&h=600&fit=crop'], category: 'Clothing', tags: ['organic', 'cotton', 'sustainable'], stock: 200, rating: 4.5, reviews: 567, featured: false, bestSeller: true, createdAt: '2024-01-20', sku: 'OCT-001',
    variants: [{ name: 'Size', options: ['XS', 'S', 'M', 'L', 'XL'] }, { name: 'Color', options: ['White', 'Black', 'Navy', 'Grey'] }]
  },
  {
    id: '4', name: 'Premium Leather Backpack', description: 'Handcrafted genuine leather backpack with laptop compartment, multiple pockets, and adjustable straps. Perfect for work or travel. Durable and stylish.', price: 28999, compareAtPrice: 37999, images: ['https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&h=600&fit=crop'], category: 'Accessories', tags: ['leather', 'backpack', 'travel'], stock: 32, rating: 4.7, reviews: 145, featured: true, createdAt: '2024-02-10', sku: 'LBP-100',
    specifications: [{ key: 'Material', value: 'Genuine Leather' }, { key: 'Laptop Size', value: 'Up to 15.6"' }, { key: 'Capacity', value: '25L' }]
  },
  {
    id: '5', name: 'Minimalist Desk Lamp', description: 'Modern LED desk lamp with adjustable brightness, color temperature control, and USB charging port. Sleek aluminum design perfect for home office or study.', price: 8999, images: ['https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=600&fit=crop'], category: 'Home & Garden', tags: ['lighting', 'desk', 'led'], stock: 95, rating: 4.4, reviews: 88, featured: false, newArrival: true, createdAt: '2024-01-25', sku: 'DL-MIN-01'
  },
  {
    id: '6', name: 'Running Shoes Ultra Boost', description: 'Lightweight running shoes with responsive cushioning, breathable mesh upper, and durable rubber outsole. Designed for long-distance comfort and performance.', price: 22999, compareAtPrice: 29999, images: ['https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=600&fit=crop'], category: 'Sports', tags: ['running', 'shoes', 'athletic'], stock: 120, rating: 4.9, reviews: 412, featured: true, bestSeller: true, createdAt: '2024-02-05', sku: 'RS-UB-300',
    variants: [{ name: 'Size', options: ['7', '8', '9', '10', '11', '12'] }, { name: 'Color', options: ['Red/Black', 'Blue/White', 'All Black'] }]
  },
  {
    id: '7', name: 'Bestselling Novel Collection', description: 'Curated collection of 5 bestselling novels from award-winning authors. Hardcover editions with beautiful cover art. Perfect gift for book lovers.', price: 4999, compareAtPrice: 7499, images: ['https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=600&h=600&fit=crop'], category: 'Books', tags: ['novels', 'fiction', 'collection'], stock: 60, rating: 4.3, reviews: 76, featured: false, createdAt: '2024-01-30', sku: 'BNC-500'
  },
  {
    id: '8', name: 'Luxury Skincare Set', description: 'Complete skincare routine with cleanser, toner, serum, and moisturizer. Made with natural ingredients and dermatologist tested. Suitable for all skin types.', price: 18999, compareAtPrice: 24999, images: ['https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=600&h=600&fit=crop'], category: 'Beauty', tags: ['skincare', 'natural', 'luxury'], stock: 55, rating: 4.6, reviews: 203, featured: true, newArrival: true, createdAt: '2024-02-08', sku: 'LSS-PRO'
  },
  {
    id: '9', name: 'Bluetooth Portable Speaker', description: 'Waterproof portable speaker with 360° sound, 20-hour battery, and deep bass. Perfect for outdoor adventures, picnics, and parties.', price: 12999, images: ['https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600&h=600&fit=crop'], category: 'Electronics', tags: ['bluetooth', 'speaker', 'portable'], stock: 88, rating: 4.5, reviews: 321, featured: false, bestSeller: true, createdAt: '2024-02-12', sku: 'BPS-360',
    variants: [{ name: 'Color', options: ['Black', 'Blue', 'Red', 'Green'] }]
  },
  {
    id: '10', name: 'Ceramic Plant Pot Set', description: 'Set of 3 handmade ceramic plant pots with drainage holes and saucers. Modern matte finish in neutral tones. Perfect for indoor plants.', price: 5499, images: ['https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=600&h=600&fit=crop'], category: 'Home & Garden', tags: ['ceramic', 'plants', 'decor'], stock: 150, rating: 4.7, reviews: 98, featured: false, createdAt: '2024-02-15', sku: 'CPP-SET3'
  },
  {
    id: '11', name: 'Yoga Mat Premium', description: 'Extra thick non-slip yoga mat with alignment lines. Made from eco-friendly TPE material with carrying strap included. Perfect for yoga, pilates, and meditation.', price: 6999, images: ['https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=600&h=600&fit=crop'], category: 'Sports', tags: ['yoga', 'fitness', 'eco-friendly'], stock: 175, rating: 4.4, reviews: 156, featured: false, newArrival: true, createdAt: '2024-01-18', sku: 'YM-PRE-01',
    variants: [{ name: 'Color', options: ['Purple', 'Blue', 'Pink', 'Grey'] }]
  },
  {
    id: '12', name: 'Vintage Sunglasses', description: 'Retro-inspired polarized sunglasses with UV400 protection. Lightweight acetate frame with premium lenses. Classic style for men and women.', price: 9999, compareAtPrice: 14999, images: ['https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&h=600&fit=crop'], category: 'Accessories', tags: ['sunglasses', 'vintage', 'polarized'], stock: 67, rating: 4.3, reviews: 87, featured: false, createdAt: '2024-02-20', sku: 'VS-RET-01',
    variants: [{ name: 'Color', options: ['Tortoise', 'Black', 'Clear'] }]
  },
  {
    id: '13', name: 'Wireless Charging Pad', description: 'Fast wireless charging pad compatible with all Qi-enabled devices. Sleek design with LED indicator and anti-slip surface. 15W fast charging support.', price: 3499, compareAtPrice: 4999, images: ['https://images.unsplash.com/photo-1586816879360-004f5b0c51e3?w=600&h=600&fit=crop'], category: 'Electronics', tags: ['wireless', 'charger', 'accessories'], stock: 230, rating: 4.4, reviews: 178, featured: false, newArrival: true, createdAt: '2024-03-01', sku: 'WCP-15W'
  },
  {
    id: '14', name: 'Denim Jacket Classic', description: 'Classic blue denim jacket with premium stitching, brass buttons, and comfortable fit. Timeless piece for your wardrobe that goes with everything.', price: 7499, compareAtPrice: 9999, images: ['https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=600&h=600&fit=crop'], category: 'Clothing', tags: ['denim', 'jacket', 'classic'], stock: 85, rating: 4.6, reviews: 132, featured: true, createdAt: '2024-02-28', sku: 'DJ-CLS-01',
    variants: [{ name: 'Size', options: ['S', 'M', 'L', 'XL', 'XXL'] }]
  },
  {
    id: '15', name: 'Smart Home LED Bulb Pack', description: 'Pack of 4 smart LED bulbs with WiFi control, 16 million colors, and voice assistant compatibility. Energy-efficient and long-lasting.', price: 4999, images: ['https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=600&h=600&fit=crop'], category: 'Home & Garden', tags: ['smart home', 'led', 'lighting'], stock: 190, rating: 4.5, reviews: 245, featured: false, bestSeller: true, createdAt: '2024-03-05', sku: 'SLB-4PK'
  },
  {
    id: '16', name: 'Kids Educational Tablet', description: 'Educational tablet designed for children ages 3-10 with pre-loaded learning apps, parental controls, and durable case. Fun and educational.', price: 15999, compareAtPrice: 19999, images: ['https://images.unsplash.com/photo-1544397751-78d93db71548?w=600&h=600&fit=crop'], category: 'Toys', tags: ['kids', 'tablet', 'educational'], stock: 42, rating: 4.3, reviews: 89, featured: false, newArrival: true, createdAt: '2024-03-10', sku: 'KET-PRO'
  },
];

export const orders: Order[] = [
  { id: 'ORD-001', items: [{ product: products[0], quantity: 1 }], total: 45999, status: 'delivered', customer: { id: '1', name: 'Ahmed Khan', email: 'ahmed@example.com', phone: '+92 300 1234567', orders: 5, totalSpent: 189999, joinDate: '2023-06-15', avatar: 'AK' }, date: '2024-02-20', shippingAddress: 'House 12, Block F, DHA Phase 5, Lahore', paymentMethod: 'JazzCash' },
  { id: 'ORD-002', items: [{ product: products[2], quantity: 3 }, { product: products[4], quantity: 1 }], total: 17996, status: 'shipped', customer: { id: '2', name: 'Fatima Ali', email: 'fatima@example.com', phone: '+92 321 2345678', orders: 3, totalSpent: 54999, joinDate: '2023-08-20', avatar: 'FA' }, date: '2024-02-22', shippingAddress: 'Flat 5, Al-Noor Apartments, Clifton, Karachi', paymentMethod: 'EasyPaisa' },
  { id: 'ORD-003', items: [{ product: products[5], quantity: 1 }], total: 22999, status: 'processing', customer: { id: '3', name: 'Hassan Raza', email: 'hassan@example.com', phone: '+92 333 3456789', orders: 2, totalSpent: 45998, joinDate: '2023-10-05', avatar: 'HR' }, date: '2024-02-24', shippingAddress: 'Street 5, Sector G-11, Islamabad', paymentMethod: 'Bank Transfer' },
  { id: 'ORD-004', items: [{ product: products[7], quantity: 1 }, { product: products[11], quantity: 1 }], total: 28998, status: 'pending', customer: { id: '4', name: 'Ayesha Malik', email: 'ayesha@example.com', phone: '+92 345 4567890', orders: 7, totalSpent: 219999, joinDate: '2023-04-10', avatar: 'AM' }, date: '2024-02-25', shippingAddress: 'House 45, Gulberg III, Lahore', paymentMethod: 'COD' },
  { id: 'ORD-005', items: [{ product: products[1], quantity: 1 }], total: 38499, status: 'delivered', customer: { id: '5', name: 'Usman Sheikh', email: 'usman@example.com', phone: '+92 311 5678901', orders: 1, totalSpent: 38499, joinDate: '2024-01-15', avatar: 'US' }, date: '2024-02-18', shippingAddress: 'Plot 23, Bahria Town Phase 4, Rawalpindi', paymentMethod: 'Credit Card' },
  { id: 'ORD-006', items: [{ product: products[3], quantity: 1 }, { product: products[8], quantity: 2 }], total: 54997, status: 'shipped', customer: { id: '6', name: 'Sara Ahmed', email: 'sara@example.com', phone: '+92 312 6789012', orders: 4, totalSpent: 87999, joinDate: '2023-07-22', avatar: 'SA' }, date: '2024-02-23', shippingAddress: 'Block 7, Pechs Society, Karachi', paymentMethod: 'JazzCash' },
  { id: 'ORD-007', items: [{ product: products[9], quantity: 2 }], total: 10998, status: 'cancelled', customer: { id: '7', name: 'Bilal Hussain', email: 'bilal@example.com', phone: '+92 301 7890123', orders: 2, totalSpent: 15499, joinDate: '2023-11-30', avatar: 'BH' }, date: '2024-02-21', shippingAddress: 'House 78, Model Town, Lahore', paymentMethod: 'EasyPaisa' },
  { id: 'ORD-008', items: [{ product: products[6], quantity: 1 }, { product: products[10], quantity: 1 }], total: 11998, status: 'processing', customer: { id: '8', name: 'Zainab Noor', email: 'zainab@example.com', phone: '+92 322 8901234', orders: 6, totalSpent: 154999, joinDate: '2023-05-08', avatar: 'ZN' }, date: '2024-02-26', shippingAddress: 'Street 10, F-8/3, Islamabad', paymentMethod: 'Bank Transfer' },
];

export const customers: Customer[] = [
  { id: '1', name: 'Ahmed Khan', email: 'ahmed@example.com', phone: '+92 300 1234567', orders: 5, totalSpent: 189999, joinDate: '2023-06-15', avatar: 'AK' },
  { id: '2', name: 'Fatima Ali', email: 'fatima@example.com', phone: '+92 321 2345678', orders: 3, totalSpent: 54999, joinDate: '2023-08-20', avatar: 'FA' },
  { id: '3', name: 'Hassan Raza', email: 'hassan@example.com', phone: '+92 333 3456789', orders: 2, totalSpent: 45998, joinDate: '2023-10-05', avatar: 'HR' },
  { id: '4', name: 'Ayesha Malik', email: 'ayesha@example.com', phone: '+92 345 4567890', orders: 7, totalSpent: 219999, joinDate: '2023-04-10', avatar: 'AM' },
  { id: '5', name: 'Usman Sheikh', email: 'usman@example.com', phone: '+92 311 5678901', orders: 1, totalSpent: 38499, joinDate: '2024-01-15', avatar: 'US' },
  { id: '6', name: 'Sara Ahmed', email: 'sara@example.com', phone: '+92 312 6789012', orders: 4, totalSpent: 87999, joinDate: '2023-07-22', avatar: 'SA' },
  { id: '7', name: 'Bilal Hussain', email: 'bilal@example.com', phone: '+92 301 7890123', orders: 2, totalSpent: 15499, joinDate: '2023-11-30', avatar: 'BH' },
  { id: '8', name: 'Zainab Noor', email: 'zainab@example.com', phone: '+92 322 8901234', orders: 6, totalSpent: 154999, joinDate: '2023-05-08', avatar: 'ZN' },
];

export const salesData = [
  { month: 'Jan', revenue: 1250000, orders: 45 },
  { month: 'Feb', revenue: 1820000, orders: 62 },
  { month: 'Mar', revenue: 1580000, orders: 55 },
  { month: 'Apr', revenue: 2210000, orders: 78 },
  { month: 'May', revenue: 1950000, orders: 68 },
  { month: 'Jun', revenue: 2580000, orders: 92 },
  { month: 'Jul', revenue: 2840000, orders: 105 },
  { month: 'Aug', revenue: 2460000, orders: 88 },
  { month: 'Sep', revenue: 3120000, orders: 115 },
  { month: 'Oct', revenue: 2780000, orders: 98 },
  { month: 'Nov', revenue: 3560000, orders: 132 },
  { month: 'Dec', revenue: 4210000, orders: 158 },
];

export const categoryData = [
  { name: 'Electronics', value: 35, color: '#6366f1' },
  { name: 'Clothing', value: 22, color: '#ec4899' },
  { name: 'Home & Garden', value: 15, color: '#14b8a6' },
  { name: 'Sports', value: 12, color: '#f59e0b' },
  { name: 'Accessories', value: 10, color: '#8b5cf6' },
  { name: 'Beauty', value: 6, color: '#ef4444' },
];

export const testimonials = [
  { name: 'Ahmad R.', location: 'Lahore', text: 'Amazing shopping experience! The products are genuine and delivery was super fast. Will definitely shop again.', rating: 5, avatar: 'AR' },
  { name: 'Sana K.', location: 'Karachi', text: 'Love the quality of products. Customer support is very helpful and responsive. Highly recommended!', rating: 5, avatar: 'SK' },
  { name: 'Imran M.', location: 'Islamabad', text: 'Best online store in Pakistan. Prices are reasonable and the COD option makes it very convenient.', rating: 4, avatar: 'IM' },
  { name: 'Hira F.', location: 'Faisalabad', text: 'Great variety of products with excellent quality. Free shipping above Rs. 5,000 is a great deal!', rating: 5, avatar: 'HF' },
];
