import { HashRouter, Routes, Route } from 'react-router-dom';
import { CartProvider } from '@/context/CartContext';
import { StoreProvider } from '@/context/StoreContext';
import { Navbar } from '@/components/store/Navbar';
import { Footer } from '@/components/store/Footer';
import { CartDrawer } from '@/components/store/CartDrawer';
import { Notification } from '@/components/store/Notification';
import { Home } from '@/pages/Home';
import { Shop } from '@/pages/Shop';
import { ProductDetail } from '@/pages/ProductDetail';
import { Checkout } from '@/pages/Checkout';
import { Categories } from '@/pages/Categories';
import { About } from '@/pages/About';
import { Deals } from '@/pages/Deals';
import { Wishlist } from '@/pages/Wishlist';
import { AdminLayout } from '@/pages/admin/AdminLayout';
import { Dashboard } from '@/pages/admin/Dashboard';
import { AdminProducts } from '@/pages/admin/AdminProducts';
import { AdminOrders } from '@/pages/admin/AdminOrders';
import { AdminCustomers } from '@/pages/admin/AdminCustomers';
import { AdminAnalytics } from '@/pages/admin/AdminAnalytics';
import { AdminDiscounts } from '@/pages/admin/AdminDiscounts';
import { AdminSettings } from '@/pages/admin/AdminSettings';
import { AdminSlider } from '@/pages/admin/AdminSlider';
import { AdminCategories } from '@/pages/admin/AdminCategories';
import { AdminPaymentMethods } from '@/pages/admin/AdminPaymentMethods';

function StoreLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />
      <CartDrawer />
      <Notification />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}

export function App() {
  return (
    <HashRouter>
      <StoreProvider>
        <CartProvider>
          <Routes>
            {/* Store Routes */}
            <Route path="/" element={<StoreLayout><Home /></StoreLayout>} />
            <Route path="/shop" element={<StoreLayout><Shop /></StoreLayout>} />
            <Route path="/product/:id" element={<StoreLayout><ProductDetail /></StoreLayout>} />
            <Route path="/checkout" element={<StoreLayout><Checkout /></StoreLayout>} />
            <Route path="/categories" element={<StoreLayout><Categories /></StoreLayout>} />
            <Route path="/about" element={<StoreLayout><About /></StoreLayout>} />
            <Route path="/deals" element={<StoreLayout><Deals /></StoreLayout>} />
            <Route path="/wishlist" element={<StoreLayout><Wishlist /></StoreLayout>} />

            {/* Admin Routes */}
            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<Dashboard />} />
              <Route path="products" element={<AdminProducts />} />
              <Route path="categories" element={<AdminCategories />} />
              <Route path="orders" element={<AdminOrders />} />
              <Route path="customers" element={<AdminCustomers />} />
              <Route path="analytics" element={<AdminAnalytics />} />
              <Route path="discounts" element={<AdminDiscounts />} />
              <Route path="payments" element={<AdminPaymentMethods />} />
              <Route path="slider" element={<AdminSlider />} />
              <Route path="settings" element={<AdminSettings />} />
            </Route>
          </Routes>
        </CartProvider>
      </StoreProvider>
    </HashRouter>
  );
}
