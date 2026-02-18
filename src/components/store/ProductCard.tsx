import { Star, ShoppingCart, Heart, Eye } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Product } from '@/data/store';
import { useCart } from '@/context/CartContext';
import { useStore } from '@/context/StoreContext';

export function ProductCard({ product }: { product: Product }) {
  const { addToCart, toggleWishlist, isInWishlist } = useCart();
  const { fmtPrice } = useStore();
  const liked = isInWishlist(product.id);
  const discount = product.compareAtPrice
    ? Math.round((1 - product.price / product.compareAtPrice) * 100)
    : 0;

  return (
    <div className="group bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-xl hover:shadow-indigo-100/50 transition-all duration-300 hover:-translate-y-1 animate-fade-in">
      <Link to={`/product/${product.id}`} className="block relative aspect-square overflow-hidden bg-gray-50">
        <img src={product.images[0]} alt={product.name} loading="lazy"
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
        <div className="absolute top-2 left-2 flex flex-col gap-1">
          {discount > 0 && <span className="px-2 py-0.5 bg-red-500 text-white text-[10px] font-bold rounded-md shadow-sm">-{discount}%</span>}
          {product.featured && <span className="px-2 py-0.5 bg-indigo-600 text-white text-[10px] font-bold rounded-md shadow-sm">Featured</span>}
          {product.newArrival && <span className="px-2 py-0.5 bg-emerald-500 text-white text-[10px] font-bold rounded-md shadow-sm">New</span>}
          {product.bestSeller && <span className="px-2 py-0.5 bg-amber-500 text-white text-[10px] font-bold rounded-md shadow-sm">Best Seller</span>}
        </div>
        <div className="absolute top-2 right-2 flex flex-col gap-1 opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0 transition-all duration-300">
          <button onClick={(e) => { e.preventDefault(); toggleWishlist(product); }}
            className={`w-8 h-8 rounded-full flex items-center justify-center shadow-lg transition-colors ${liked ? 'bg-red-500 text-white' : 'bg-white text-gray-600 hover:bg-red-50 hover:text-red-500'}`}>
            <Heart size={14} className={liked ? 'fill-current' : ''} />
          </button>
          <Link to={`/product/${product.id}`} onClick={(e) => e.stopPropagation()}
            className="w-8 h-8 rounded-full bg-white text-gray-600 flex items-center justify-center shadow-lg hover:bg-indigo-50 hover:text-indigo-600 transition-colors">
            <Eye size={14} />
          </Link>
        </div>
        {product.stock <= 10 && product.stock > 0 && (
          <div className="absolute bottom-2 left-2 right-2">
            <div className="bg-red-500/90 text-white text-[10px] font-bold text-center py-1 rounded-md backdrop-blur-sm">
              Only {product.stock} left!
            </div>
          </div>
        )}
      </Link>

      <div className="p-3 sm:p-4">
        <div className="flex items-center gap-1 mb-1.5">
          <span className="text-[10px] font-semibold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-full">{product.category}</span>
        </div>
        <Link to={`/product/${product.id}`}>
          <h3 className="font-semibold text-gray-900 text-sm line-clamp-2 hover:text-indigo-600 transition-colors leading-snug min-h-[2.5rem]">
            {product.name}
          </h3>
        </Link>
        <div className="flex items-center gap-1 mt-1.5">
          <div className="flex">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={12} className={i < Math.floor(product.rating) ? 'fill-amber-400 text-amber-400' : 'text-gray-200'} />
            ))}
          </div>
          <span className="text-[11px] font-medium text-gray-600">{product.rating}</span>
          <span className="text-[10px] text-gray-400">({product.reviews})</span>
        </div>
        <div className="flex items-center gap-2 mt-2">
          <span className="text-base sm:text-lg font-extrabold text-gray-900">{fmtPrice(product.price)}</span>
        </div>
        {product.compareAtPrice && (
          <div className="flex items-center gap-2 mt-0.5">
            <span className="text-xs text-gray-400 line-through">{fmtPrice(product.compareAtPrice)}</span>
            <span className="text-[10px] font-bold text-red-500">Save {fmtPrice(product.compareAtPrice - product.price)}</span>
          </div>
        )}
        <button
          onClick={(e) => { e.preventDefault(); addToCart(product); }}
          className="w-full flex items-center justify-center gap-2 py-2.5 mt-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl text-sm font-semibold hover:from-indigo-700 hover:to-purple-700 transition-all duration-200 shadow-md shadow-indigo-200/50 hover:shadow-lg hover:shadow-indigo-300/50 active:scale-[0.98]">
          <ShoppingCart size={15} /> Add to Cart
        </button>
      </div>
    </div>
  );
}
