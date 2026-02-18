import { ProductCard } from '@/components/store/ProductCard';
import { useStore } from '@/context/StoreContext';
import { Zap, Clock, Percent } from 'lucide-react';
import { useState, useEffect } from 'react';

export function Deals() {
  const { products, fmtPrice } = useStore();
  const dealsProducts = products.filter(p => p.compareAtPrice);
  const [timeLeft, setTimeLeft] = useState({ hours: 8, minutes: 32, seconds: 15 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        let { hours, minutes, seconds } = prev;
        seconds--;
        if (seconds < 0) { seconds = 59; minutes--; }
        if (minutes < 0) { minutes = 59; hours--; }
        if (hours < 0) { hours = 23; minutes = 59; seconds = 59; }
        return { hours, minutes, seconds };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="animate-fade-in">
      <div className="bg-gradient-to-r from-red-600 via-rose-600 to-pink-600 py-10 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <div className="flex items-center justify-center gap-2 mb-3">
            <Zap size={24} className="animate-pulse" />
            <h1 className="text-2xl sm:text-4xl font-extrabold">Hot Deals & Offers</h1>
            <Zap size={24} className="animate-pulse" />
          </div>
          <p className="text-white/80 text-sm sm:text-base mb-6">Save big with our exclusive discounts and limited-time offers!</p>
          <div className="flex items-center justify-center gap-2">
            <Clock size={18} />
            <span className="font-medium text-sm">Flash Sale Ends In:</span>
            {[
              { val: timeLeft.hours, label: 'Hrs' },
              { val: timeLeft.minutes, label: 'Min' },
              { val: timeLeft.seconds, label: 'Sec' },
            ].map((t, i) => (
              <div key={i} className="flex items-center gap-1">
                <span className="bg-white text-red-600 font-extrabold text-lg px-3 py-1.5 rounded-lg min-w-[48px] text-center shadow-lg">
                  {String(t.val).padStart(2, '0')}
                </span>
                <span className="text-white/60 text-xs">{t.label}</span>
                {i < 2 && <span className="text-white/50 font-bold text-lg ml-1">:</span>}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-amber-50 to-yellow-50 border-y border-amber-100 py-4">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-2 text-amber-800">
            <Percent size={18} />
            <span className="text-sm sm:text-base font-semibold">Use code <span className="bg-amber-200 px-2 py-0.5 rounded font-mono font-bold">SAVE10</span> for extra 10% off! | Use <span className="bg-amber-200 px-2 py-0.5 rounded font-mono font-bold">WELCOME20</span> for 20% off your first order!</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="mb-6">
          <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900">{dealsProducts.length} Deals Available</h2>
          <p className="text-sm text-gray-500">Save up to {Math.max(...dealsProducts.map(p => Math.round((1 - p.price / (p.compareAtPrice || p.price)) * 100)))}% on selected items</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
          {dealsProducts.slice(0, 4).map(p => {
            const savings = (p.compareAtPrice || 0) - p.price;
            return (
              <div key={p.id} className="bg-red-50 rounded-xl p-3 text-center border border-red-100">
                <p className="text-lg font-extrabold text-red-600">{fmtPrice(savings)}</p>
                <p className="text-[10px] text-gray-500 mt-0.5 truncate">{p.name}</p>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
          {dealsProducts.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      </div>
    </div>
  );
}
