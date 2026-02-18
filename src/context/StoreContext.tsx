import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';
import { products as initialProducts, orders as initialOrders, customers as initialCustomers, sliderImages as initialSliderImages, type Product, type Order, type Customer } from '@/data/store';

export interface StoreCategory {
  id: string;
  name: string;
  description: string;
  image: string;
  icon: string;
  color: string;
  active: boolean;
  featured: boolean;
  order: number;
}

export interface SliderImage {
  id: number;
  image: string;
  title: string;
  subtitle: string;
  cta: string;
  gradient: string;
  active: boolean;
}

export interface StoreSettings {
  storeName: string;
  storeEmail: string;
  storePhone: string;
  storeDescription: string;
  storeAddress: string;
  currency: string;
  currencySymbol: string;
  logoUrl: string;
  brandColor: string;
  freeShippingMin: number;
  shippingFee: number;
  taxEnabled: boolean;
  taxRate: number;
  enableCOD: boolean;
  enableJazzCash: boolean;
  enableEasyPaisa: boolean;
  enableCard: boolean;
  enableBankTransfer: boolean;
  notifyNewOrder: boolean;
  notifyLowStock: boolean;
  notifyNewCustomer: boolean;
  notifyReview: boolean;
  notifyAbandonedCart: boolean;
  notifyWeeklyReport: boolean;
  lowStockThreshold: number;
  announcementBar: string;
  socialFacebook: string;
  socialInstagram: string;
  socialWhatsApp: string;
}

const defaultSettings: StoreSettings = {
  storeName: 'ShopVista',
  storeEmail: 'hello@shopvista.pk',
  storePhone: '+92 300 1234567',
  storeDescription: "Pakistan's premium online shopping experience with curated products, cash on delivery, and exceptional customer service.",
  storeAddress: 'Gulberg III, Lahore, Pakistan',
  currency: 'PKR',
  currencySymbol: 'Rs.',
  logoUrl: '',
  brandColor: '#6366f1',
  freeShippingMin: 5000,
  shippingFee: 250,
  taxEnabled: false,
  taxRate: 0,
  enableCOD: true,
  enableJazzCash: true,
  enableEasyPaisa: true,
  enableCard: true,
  enableBankTransfer: true,
  notifyNewOrder: true,
  notifyLowStock: true,
  notifyNewCustomer: false,
  notifyReview: true,
  notifyAbandonedCart: true,
  notifyWeeklyReport: true,
  lowStockThreshold: 10,
  announcementBar: '🚚 Free delivery on orders above Rs. 5,000',
  socialFacebook: 'https://facebook.com/shopvista',
  socialInstagram: 'https://instagram.com/shopvista',
  socialWhatsApp: '+923001234567',
};

export interface PaymentMethod {
  id: string;
  name: string;
  type: 'bank' | 'mobile_wallet' | 'cod' | 'card' | 'other';
  icon: string;
  accountHolderName: string;
  accountNumber: string;
  ibanNumber: string;
  bankName: string;
  branchCode: string;
  instructions: string;
  active: boolean;
  order: number;
}

export interface Discount {
  id: string;
  code: string;
  type: 'percentage' | 'fixed';
  value: number;
  minOrder: number;
  usageLimit: number;
  used: number;
  expiresAt: string;
  active: boolean;
}

const initialCategories: StoreCategory[] = [
  { id: 'cat-1', name: 'Electronics', description: 'Latest gadgets, smartphones, laptops & accessories', image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400&h=300&fit=crop', icon: '💻', color: 'from-indigo-500 to-blue-600', active: true, featured: true, order: 1 },
  { id: 'cat-2', name: 'Clothing', description: 'Trendy fashion for men, women & kids', image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=400&h=300&fit=crop', icon: '👕', color: 'from-pink-500 to-rose-600', active: true, featured: true, order: 2 },
  { id: 'cat-3', name: 'Home & Garden', description: 'Home decor, furniture & garden essentials', image: 'https://images.unsplash.com/photo-1484101403633-562f891dc89a?w=400&h=300&fit=crop', icon: '🏡', color: 'from-emerald-500 to-teal-600', active: true, featured: true, order: 3 },
  { id: 'cat-4', name: 'Sports', description: 'Sports gear, fitness equipment & activewear', image: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=400&h=300&fit=crop', icon: '⚽', color: 'from-amber-500 to-orange-600', active: true, featured: true, order: 4 },
  { id: 'cat-5', name: 'Books', description: 'Bestsellers, novels, academic & educational books', image: 'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=400&h=300&fit=crop', icon: '📚', color: 'from-violet-500 to-purple-600', active: true, featured: false, order: 5 },
  { id: 'cat-6', name: 'Beauty', description: 'Skincare, makeup, fragrances & grooming', image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&h=300&fit=crop', icon: '💄', color: 'from-red-500 to-pink-600', active: true, featured: true, order: 6 },
  { id: 'cat-7', name: 'Toys', description: 'Educational toys, games & kids entertainment', image: 'https://images.unsplash.com/photo-1558060370-d644479cb6f7?w=400&h=300&fit=crop', icon: '🧸', color: 'from-cyan-500 to-blue-600', active: true, featured: false, order: 7 },
  { id: 'cat-8', name: 'Accessories', description: 'Bags, watches, jewelry & lifestyle accessories', image: 'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=400&h=300&fit=crop', icon: '👜', color: 'from-lime-500 to-green-600', active: true, featured: true, order: 8 },
];

const initialPaymentMethods: PaymentMethod[] = [
  { id: 'pm-1', name: 'JazzCash', type: 'mobile_wallet', icon: '📱', accountHolderName: 'ShopVista Pvt Ltd', accountNumber: '0300-1234567', ibanNumber: '', bankName: 'JazzCash', branchCode: '', instructions: 'Send payment to 0300-1234567 and upload screenshot', active: true, order: 1 },
  { id: 'pm-2', name: 'EasyPaisa', type: 'mobile_wallet', icon: '📲', accountHolderName: 'ShopVista Pvt Ltd', accountNumber: '0345-9876543', ibanNumber: '', bankName: 'EasyPaisa', branchCode: '', instructions: 'Send payment to 0345-9876543 and upload screenshot', active: true, order: 2 },
  { id: 'pm-3', name: 'HBL Bank Transfer', type: 'bank', icon: '🏦', accountHolderName: 'ShopVista Pvt Ltd', accountNumber: '1234-5678-9012-3456', ibanNumber: 'PK36HABB0012345678901234', bankName: 'Habib Bank Limited (HBL)', branchCode: '0154', instructions: 'Transfer to HBL account and upload receipt screenshot', active: true, order: 3 },
  { id: 'pm-4', name: 'Meezan Bank Transfer', type: 'bank', icon: '🏛️', accountHolderName: 'ShopVista Pvt Ltd', accountNumber: '0987-6543-2109-8765', ibanNumber: 'PK12MEZN0098765432109876', bankName: 'Meezan Bank', branchCode: '0321', instructions: 'Transfer to Meezan Bank account and upload receipt', active: true, order: 4 },
  { id: 'pm-5', name: 'Cash on Delivery', type: 'cod', icon: '💵', accountHolderName: '', accountNumber: '', ibanNumber: '', bankName: '', branchCode: '', instructions: 'Pay cash when you receive your order. Rs. 250 extra COD charges may apply.', active: true, order: 5 },
  { id: 'pm-6', name: 'Credit/Debit Card', type: 'card', icon: '💳', accountHolderName: '', accountNumber: '', ibanNumber: '', bankName: '', branchCode: '', instructions: 'Visa, Mastercard, UnionPay accepted. Secure payment via payment gateway.', active: true, order: 6 },
];

const initialDiscounts: Discount[] = [
  { id: '1', code: 'SAVE10', type: 'percentage', value: 10, minOrder: 2000, usageLimit: 500, used: 234, expiresAt: '2025-12-31', active: true },
  { id: '2', code: 'WELCOME20', type: 'percentage', value: 20, minOrder: 0, usageLimit: 1000, used: 567, expiresAt: '2025-12-31', active: true },
  { id: '3', code: 'FLAT500', type: 'fixed', value: 500, minOrder: 5000, usageLimit: 200, used: 89, expiresAt: '2025-06-30', active: true },
  { id: '4', code: 'VIP30', type: 'percentage', value: 30, minOrder: 10000, usageLimit: 50, used: 12, expiresAt: '2025-09-15', active: false },
  { id: '5', code: 'FREESHIP', type: 'fixed', value: 250, minOrder: 3000, usageLimit: 300, used: 198, expiresAt: '2025-07-31', active: true },
];

// Convert initial slider data to include 'active' field
const defaultSliderImages: SliderImage[] = initialSliderImages.map(s => ({ ...s, active: true }));

interface StoreContextType {
  // Products
  products: Product[];
  addProduct: (product: Product) => void;
  updateProduct: (id: string, updates: Partial<Product>) => void;
  deleteProduct: (id: string) => void;

  // Orders
  orders: Order[];
  addOrder: (order: Order) => void;
  updateOrderStatus: (id: string, status: Order['status']) => void;

  // Customers
  customers: Customer[];
  addCustomer: (customer: Customer) => void;

  // Settings
  settings: StoreSettings;
  updateSettings: (updates: Partial<StoreSettings>) => void;

  // Discounts
  discounts: Discount[];
  addDiscount: (discount: Discount) => void;
  updateDiscount: (id: string, updates: Partial<Discount>) => void;
  deleteDiscount: (id: string) => void;

  // Slider Images
  sliderImages: SliderImage[];
  addSliderImage: (slide: SliderImage) => void;
  updateSliderImage: (id: number, updates: Partial<SliderImage>) => void;
  deleteSliderImage: (id: number) => void;
  reorderSliderImages: (images: SliderImage[]) => void;

  // Categories
  storeCategories: StoreCategory[];
  addCategory: (category: StoreCategory) => void;
  updateCategory: (id: string, updates: Partial<StoreCategory>) => void;
  deleteCategory: (id: string) => void;
  reorderCategories: (categories: StoreCategory[]) => void;

  // Payment Methods
  paymentMethods: PaymentMethod[];
  addPaymentMethod: (method: PaymentMethod) => void;
  updatePaymentMethod: (id: string, updates: Partial<PaymentMethod>) => void;
  deletePaymentMethod: (id: string) => void;
  reorderPaymentMethods: (methods: PaymentMethod[]) => void;

  // Order payment
  updateOrderPayment: (orderId: string, screenshot: string) => void;
  verifyOrderPayment: (orderId: string, verified: boolean) => void;

  // Format price
  fmtPrice: (price: number) => string;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [orders, setOrders] = useState<Order[]>(initialOrders);
  const [customers, setCustomers] = useState<Customer[]>(initialCustomers);
  const [settings, setSettings] = useState<StoreSettings>(defaultSettings);
  const [discounts, setDiscounts] = useState<Discount[]>(initialDiscounts);
  const [sliderImages, setSliderImages] = useState<SliderImage[]>(defaultSliderImages);
  const [storeCategories, setStoreCategories] = useState<StoreCategory[]>(initialCategories);
  const [paymentMethods, setPaymentMethods] = useState<PaymentMethod[]>(initialPaymentMethods);

  const addProduct = useCallback((product: Product) => {
    setProducts(prev => [product, ...prev]);
  }, []);

  const updateProduct = useCallback((id: string, updates: Partial<Product>) => {
    setProducts(prev => prev.map(p => p.id === id ? { ...p, ...updates } : p));
  }, []);

  const deleteProduct = useCallback((id: string) => {
    setProducts(prev => prev.filter(p => p.id !== id));
  }, []);

  const addOrder = useCallback((order: Order) => {
    setOrders(prev => [order, ...prev]);
  }, []);

  const updateOrderStatus = useCallback((id: string, status: Order['status']) => {
    setOrders(prev => prev.map(o => o.id === id ? { ...o, status } : o));
  }, []);

  const addCustomer = useCallback((customer: Customer) => {
    setCustomers(prev => [...prev, customer]);
  }, []);

  const updateSettings = useCallback((updates: Partial<StoreSettings>) => {
    setSettings(prev => ({ ...prev, ...updates }));
  }, []);

  const addDiscount = useCallback((discount: Discount) => {
    setDiscounts(prev => [discount, ...prev]);
  }, []);

  const updateDiscount = useCallback((id: string, updates: Partial<Discount>) => {
    setDiscounts(prev => prev.map(d => d.id === id ? { ...d, ...updates } : d));
  }, []);

  const deleteDiscount = useCallback((id: string) => {
    setDiscounts(prev => prev.filter(d => d.id !== id));
  }, []);

  // Slider CRUD
  const addSliderImage = useCallback((slide: SliderImage) => {
    setSliderImages(prev => [...prev, slide]);
  }, []);

  const updateSliderImage = useCallback((id: number, updates: Partial<SliderImage>) => {
    setSliderImages(prev => prev.map(s => s.id === id ? { ...s, ...updates } : s));
  }, []);

  const deleteSliderImage = useCallback((id: number) => {
    setSliderImages(prev => prev.filter(s => s.id !== id));
  }, []);

  const reorderSliderImages = useCallback((images: SliderImage[]) => {
    setSliderImages(images);
  }, []);

  // Categories CRUD
  const addCategory = useCallback((category: StoreCategory) => {
    setStoreCategories(prev => [...prev, category]);
  }, []);

  const updateCategory = useCallback((id: string, updates: Partial<StoreCategory>) => {
    setStoreCategories(prev => prev.map(c => c.id === id ? { ...c, ...updates } : c));
  }, []);

  const deleteCategory = useCallback((id: string) => {
    setStoreCategories(prev => prev.filter(c => c.id !== id));
  }, []);

  const reorderCategories = useCallback((cats: StoreCategory[]) => {
    setStoreCategories(cats);
  }, []);

  // Payment Methods CRUD
  const addPaymentMethod = useCallback((method: PaymentMethod) => {
    setPaymentMethods(prev => [...prev, method]);
  }, []);

  const updatePaymentMethod = useCallback((id: string, updates: Partial<PaymentMethod>) => {
    setPaymentMethods(prev => prev.map(m => m.id === id ? { ...m, ...updates } : m));
  }, []);

  const deletePaymentMethod = useCallback((id: string) => {
    setPaymentMethods(prev => prev.filter(m => m.id !== id));
  }, []);

  const reorderPaymentMethods = useCallback((methods: PaymentMethod[]) => {
    setPaymentMethods(methods);
  }, []);

  // Order payment functions
  const updateOrderPayment = useCallback((orderId: string, screenshot: string) => {
    setOrders(prev => prev.map(o => o.id === orderId ? { ...o, paymentScreenshot: screenshot } : o));
  }, []);

  const verifyOrderPayment = useCallback((orderId: string, verified: boolean) => {
    setOrders(prev => prev.map(o => o.id === orderId ? { ...o, paymentVerified: verified } : o));
  }, []);

  const fmtPrice = useCallback((price: number) => {
    return `${settings.currencySymbol} ${price.toLocaleString('en-PK')}`;
  }, [settings.currencySymbol]);

  return (
    <StoreContext.Provider value={{
      products, addProduct, updateProduct, deleteProduct,
      orders, addOrder, updateOrderStatus,
      customers, addCustomer,
      settings, updateSettings,
      discounts, addDiscount, updateDiscount, deleteDiscount,
      sliderImages, addSliderImage, updateSliderImage, deleteSliderImage, reorderSliderImages,
      storeCategories, addCategory, updateCategory, deleteCategory, reorderCategories,
      paymentMethods, addPaymentMethod, updatePaymentMethod, deletePaymentMethod, reorderPaymentMethods,
      updateOrderPayment, verifyOrderPayment,
      fmtPrice,
    }}>
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const context = useContext(StoreContext);
  if (!context) throw new Error('useStore must be used within StoreProvider');
  return context;
}
