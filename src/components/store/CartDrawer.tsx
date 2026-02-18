import { X, Plus, Minus, ShoppingBag, Trash2, Tag } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { useStore } from '@/context/StoreContext';
import { Link } from 'react-router-dom';
import { useState } from 'react';

export function CartDrawer() {
  const { items, removeFromCart, updateQuantity, totalPrice, isCartOpen, setIsCartOpen } = useCart();
  const { fmtPrice, settings, discounts } = useStore();
  const [coupon, setCoupon] = useState('');
  const [discount, setDiscount] = useState(0);
  const [couponApplied, setCouponApplied] = useState('');

  const applyCoupon = () => {
    const found = discounts.find(d => d.code.toUpperCase() === coupon.toUpperCase() && d.active);
    if (found) {
      if (found.minOrder > 0 && totalPrice < found.minOrder) {
        setCouponApplied(`Minimum order ${fmtPrice(found.minOrder)} required`);
        setDiscount(0);
        return;
      }
      const disc = found.type === 'percentage' ? totalPrice * (found.value / 100) : found.value;
      setDiscount(disc);
      setCouponApplied(`${found.code} - ${found.type === 'percentage' ? `${found.value}% Off` : `${fmtPrice(found.value)} Off`}`);
    } else {
      setCouponApplied('Invalid coupon code');
      setDiscount(0);
    }
  };

  const shipping = totalPrice >= settings.freeShippingMin ? 0 : settings.shippingFee;
  const finalTotal = totalPrice - discount + shipping;

  if (!isCartOpen) return null;

  return (
    <div className="fixed inset-0 z-[100]">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setIsCartOpen(false)} />
      <div className="absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl flex flex-col animate-slide-in">
        <div className="flex items-center justify-between p-4 border-b border-gray-100 bg-gradient-to-r from-indigo-50 to-purple-50">
          <h2 className="text-lg font-bold flex items-center gap-2 text-gray-800">
            <ShoppingBag size={20} className="text-indigo-600" /> Shopping Cart
            <span className="text-xs bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded-full">{items.length} items</span>
          </h2>
          <button onClick={() => setIsCartOpen(false)} className="p-2 hover:bg-white/80 rounded-lg transition-colors">
            <X size={20} />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-gray-400">
            <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mb-4">
              <ShoppingBag size={40} className="opacity-30" />
            </div>
            <p className="text-lg font-semibold text-gray-500">Your cart is empty</p>
            <p className="text-sm mt-1">Add items to get started</p>
            <button onClick={() => setIsCartOpen(false)} className="mt-6 px-6 py-2.5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl text-sm font-semibold hover:from-indigo-700 hover:to-purple-700 transition-all shadow-lg">
              Continue Shopping
            </button>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {items.map(item => (
                <div key={item.product.id} className="flex gap-3 p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                  <img src={item.product.images[0]} alt={item.product.name} className="w-20 h-20 object-cover rounded-lg" />
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-medium text-gray-900 line-clamp-1">{item.product.name}</h3>
                    <p className="text-sm text-indigo-600 font-bold mt-0.5">{fmtPrice(item.product.price)}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <button onClick={() => updateQuantity(item.product.id, item.quantity - 1)} className="w-7 h-7 flex items-center justify-center rounded-lg bg-white border border-gray-200 hover:bg-indigo-50 hover:border-indigo-200 transition-colors">
                        <Minus size={13} />
                      </button>
                      <span className="text-sm font-bold w-8 text-center">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.product.id, item.quantity + 1)} className="w-7 h-7 flex items-center justify-center rounded-lg bg-white border border-gray-200 hover:bg-indigo-50 hover:border-indigo-200 transition-colors">
                        <Plus size={13} />
                      </button>
                      <span className="ml-auto text-sm font-bold text-gray-900">{fmtPrice(item.product.price * item.quantity)}</span>
                      <button onClick={() => removeFromCart(item.product.id)} className="p-1 text-red-400 hover:text-red-600 transition-colors">
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="border-t border-gray-100 p-4 space-y-3 bg-gray-50/50">
              {/* Coupon */}
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Tag size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input type="text" value={coupon} onChange={e => setCoupon(e.target.value)}
                    placeholder="Coupon code" className="w-full pl-9 pr-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
                </div>
                <button onClick={applyCoupon} className="px-4 py-2 bg-gray-900 text-white rounded-lg text-sm font-medium hover:bg-gray-800 transition-colors">
                  Apply
                </button>
              </div>
              {couponApplied && (
                <p className={`text-xs font-medium ${discount > 0 ? 'text-green-600' : 'text-red-500'}`}>{couponApplied}</p>
              )}

              <div className="space-y-1.5">
                <div className="flex justify-between text-sm text-gray-500">
                  <span>Subtotal</span>
                  <span>{fmtPrice(totalPrice)}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-sm text-green-600 font-medium">
                    <span>Discount</span>
                    <span>-{fmtPrice(discount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-sm text-gray-500">
                  <span>Shipping</span>
                  <span className={shipping === 0 ? 'text-green-600 font-medium' : ''}>{shipping === 0 ? 'Free' : fmtPrice(shipping)}</span>
                </div>
                {totalPrice < settings.freeShippingMin && (
                  <p className="text-[11px] text-amber-600 bg-amber-50 p-2 rounded-lg">
                    🚚 Add {fmtPrice(settings.freeShippingMin - totalPrice)} more for free shipping!
                  </p>
                )}
                <div className="flex justify-between text-base font-bold text-gray-900 pt-2 border-t border-gray-200">
                  <span>Total</span>
                  <span className="text-indigo-600">{fmtPrice(finalTotal)}</span>
                </div>
              </div>
              <Link to="/checkout" onClick={() => setIsCartOpen(false)}
                className="block w-full py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl text-sm font-bold hover:from-indigo-700 hover:to-purple-700 transition-all text-center shadow-lg shadow-indigo-200/50">
                Proceed to Checkout
              </Link>
              <button onClick={() => setIsCartOpen(false)} className="block w-full py-2.5 border border-gray-200 rounded-xl text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">
                Continue Shopping
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
