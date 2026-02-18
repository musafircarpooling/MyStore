import { useCart } from '@/context/CartContext';
import { ProductCard } from '@/components/store/ProductCard';
import { Heart } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Wishlist() {
  const { wishlist } = useCart();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 animate-fade-in">
      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-4">
          <Heart size={28} className="text-red-500" />
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900">My Wishlist</h1>
        <p className="text-gray-500 mt-1 text-sm">{wishlist.length} items saved</p>
      </div>

      {wishlist.length === 0 ? (
        <div className="text-center py-16">
          <Heart size={48} className="mx-auto text-gray-200 mb-4" />
          <p className="text-gray-500 text-lg font-semibold">Your wishlist is empty</p>
          <p className="text-gray-400 text-sm mt-1">Browse products and add your favorites here</p>
          <Link to="/shop" className="inline-flex items-center gap-2 mt-6 px-8 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-bold hover:from-indigo-700 hover:to-purple-700 transition-all shadow-lg">
            Browse Products
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
          {wishlist.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      )}
    </div>
  );
}
