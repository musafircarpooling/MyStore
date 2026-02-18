import { useParams, Link } from 'react-router-dom';
import { Star, ShoppingCart, Heart, Truck, Shield, RotateCcw, ChevronRight, Minus, Plus, Share2, CheckCircle2 } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useCart } from '@/context/CartContext';
import { useStore } from '@/context/StoreContext';
import { ProductCard } from '@/components/store/ProductCard';

export function ProductDetail() {
  const { id } = useParams();
  const { products, fmtPrice, settings } = useStore();
  const product = products.find(p => p.id === id);
  const { addToCart, toggleWishlist, isInWishlist, addToRecentlyViewed } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('description');
  const [selectedVariants, setSelectedVariants] = useState<Record<string, string>>({});
  const [addedToCart, setAddedToCart] = useState(false);

  useEffect(() => {
    if (product) {
      addToRecentlyViewed(product);
      product.variants?.forEach(v => {
        setSelectedVariants(prev => ({ ...prev, [v.name]: v.options[0] }));
      });
    }
  }, [product, addToRecentlyViewed]);

  if (!product) return (
    <div className="max-w-7xl mx-auto px-4 py-20 text-center animate-fade-in">
      <h1 className="text-2xl font-bold text-gray-900">Product not found</h1>
      <Link to="/shop" className="text-indigo-600 hover:underline mt-4 inline-block">Back to Shop</Link>
    </div>
  );

  const related = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);
  const discount = product.compareAtPrice ? Math.round((1 - product.price / product.compareAtPrice) * 100) : 0;
  const liked = isInWishlist(product.id);

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 animate-fade-in">
      <nav className="flex items-center gap-1.5 text-xs sm:text-sm text-gray-500 mb-6 overflow-x-auto whitespace-nowrap">
        <Link to="/" className="hover:text-gray-700">Home</Link>
        <ChevronRight size={12} />
        <Link to="/shop" className="hover:text-gray-700">Shop</Link>
        <ChevronRight size={12} />
        <Link to={`/shop?category=${product.category}`} className="hover:text-gray-700">{product.category}</Link>
        <ChevronRight size={12} />
        <span className="text-gray-900 font-medium truncate max-w-[150px]">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
        <div className="relative">
          <div className="aspect-square rounded-2xl sm:rounded-3xl overflow-hidden bg-gray-50 shadow-lg">
            <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
          </div>
          <div className="absolute top-3 sm:top-4 left-3 sm:left-4 flex flex-col gap-1.5">
            {discount > 0 && <span className="px-2.5 py-1 bg-red-500 text-white text-xs font-bold rounded-lg shadow-lg">-{discount}%</span>}
            {product.newArrival && <span className="px-2.5 py-1 bg-emerald-500 text-white text-xs font-bold rounded-lg shadow-lg">New</span>}
            {product.bestSeller && <span className="px-2.5 py-1 bg-amber-500 text-white text-xs font-bold rounded-lg shadow-lg">Best Seller</span>}
          </div>
        </div>

        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs font-semibold text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full">{product.category}</span>
            {product.featured && <span className="text-xs font-semibold text-purple-600 bg-purple-50 px-3 py-1 rounded-full">⭐ Featured</span>}
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 leading-tight">{product.name}</h1>
          <div className="flex items-center gap-3 mt-3">
            <div className="flex items-center gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={16} className={i < Math.floor(product.rating) ? 'fill-amber-400 text-amber-400' : 'text-gray-200'} />
              ))}
            </div>
            <span className="text-sm font-semibold text-gray-700">{product.rating}</span>
            <span className="text-sm text-gray-400">({product.reviews} reviews)</span>
            <span className="text-xs text-gray-400">|</span>
            <span className="text-xs text-gray-500">SKU: {product.sku}</span>
          </div>

          <div className="flex items-end gap-3 mt-5">
            <span className="text-3xl sm:text-4xl font-extrabold text-gray-900">{fmtPrice(product.price)}</span>
            {product.compareAtPrice && (
              <>
                <span className="text-lg text-gray-400 line-through mb-1">{fmtPrice(product.compareAtPrice)}</span>
                <span className="px-2.5 py-1 bg-red-50 text-red-600 rounded-lg text-sm font-bold mb-1">Save {fmtPrice(product.compareAtPrice - product.price)}</span>
              </>
            )}
          </div>

          <p className="text-gray-600 mt-4 leading-relaxed text-sm sm:text-base">{product.description}</p>

          {product.variants?.map(variant => (
            <div key={variant.name} className="mt-5">
              <h3 className="text-sm font-bold text-gray-900 mb-2">{variant.name}: <span className="text-indigo-600">{selectedVariants[variant.name]}</span></h3>
              <div className="flex flex-wrap gap-2">
                {variant.options.map(opt => (
                  <button key={opt} onClick={() => setSelectedVariants(prev => ({ ...prev, [variant.name]: opt }))}
                    className={`px-4 py-2 rounded-xl text-sm font-medium border-2 transition-all ${selectedVariants[variant.name] === opt ? 'border-indigo-600 bg-indigo-50 text-indigo-700 shadow-sm' : 'border-gray-200 text-gray-600 hover:border-gray-300'}`}>
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          ))}

          {product.specifications && (
            <div className="mt-5 bg-gray-50 rounded-xl p-4">
              <h3 className="text-sm font-bold text-gray-900 mb-2">Key Specifications</h3>
              <div className="grid grid-cols-2 gap-2">
                {product.specifications.map(spec => (
                  <div key={spec.key} className="text-sm">
                    <span className="text-gray-500">{spec.key}:</span>{' '}
                    <span className="font-medium text-gray-900">{spec.value}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="flex items-center gap-3 mt-6">
            <div className="flex items-center border-2 border-gray-200 rounded-xl overflow-hidden">
              <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="p-3 hover:bg-gray-50 transition-colors"><Minus size={16} /></button>
              <span className="px-4 py-3 font-bold text-center min-w-[50px]">{quantity}</span>
              <button onClick={() => setQuantity(quantity + 1)} className="p-3 hover:bg-gray-50 transition-colors"><Plus size={16} /></button>
            </div>
            <button onClick={handleAddToCart}
              className={`flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl font-bold transition-all shadow-lg text-sm sm:text-base ${addedToCart ? 'bg-green-600 text-white' : 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white hover:from-indigo-700 hover:to-purple-700'}`}>
              {addedToCart ? <><CheckCircle2 size={20} /> Added!</> : <><ShoppingCart size={20} /> Add to Cart</>}
            </button>
            <button onClick={() => toggleWishlist(product)}
              className={`p-3.5 rounded-xl border-2 transition-all ${liked ? 'bg-red-50 border-red-200 text-red-500' : 'border-gray-200 text-gray-400 hover:text-red-500 hover:border-red-200'}`}>
              <Heart size={20} className={liked ? 'fill-current' : ''} />
            </button>
            <button className="p-3.5 rounded-xl border-2 border-gray-200 text-gray-400 hover:text-indigo-600 hover:border-indigo-200 transition-all">
              <Share2 size={20} />
            </button>
          </div>

          <div className="mt-4">
            {product.stock > 20 ? (
              <p className="text-sm text-green-600 font-semibold flex items-center gap-1"><CheckCircle2 size={14} /> In Stock ({product.stock} available)</p>
            ) : product.stock > 0 ? (
              <p className="text-sm text-amber-600 font-semibold">⚠ Low Stock — Only {product.stock} left!</p>
            ) : (
              <p className="text-sm text-red-600 font-semibold">✕ Out of Stock</p>
            )}
          </div>

          <div className="grid grid-cols-3 gap-3 mt-6 pt-6 border-t border-gray-100">
            {[
              { icon: Truck, label: 'Free Delivery', desc: `Above ${fmtPrice(settings.freeShippingMin)}` },
              { icon: Shield, label: 'Genuine Product', desc: '100% Authentic' },
              { icon: RotateCcw, label: 'Easy Returns', desc: '7-day policy' },
            ].map(f => (
              <div key={f.label} className="text-center bg-gray-50 rounded-xl p-3">
                <f.icon size={20} className="mx-auto text-indigo-600 mb-1" />
                <p className="text-[11px] font-bold text-gray-900">{f.label}</p>
                <p className="text-[10px] text-gray-500">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-12 sm:mt-16">
        <div className="flex border-b border-gray-200 overflow-x-auto">
          {['description', 'specifications', 'reviews', 'shipping'].map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)}
              className={`px-4 sm:px-6 py-3 text-sm font-semibold capitalize transition-colors whitespace-nowrap ${activeTab === tab ? 'border-b-2 border-indigo-600 text-indigo-600' : 'text-gray-500 hover:text-gray-700'}`}>
              {tab}
            </button>
          ))}
        </div>
        <div className="py-6 sm:py-8">
          {activeTab === 'description' && <p className="text-gray-600 leading-relaxed max-w-3xl text-sm sm:text-base">{product.description}</p>}
          {activeTab === 'specifications' && product.specifications && (
            <div className="max-w-lg">
              {product.specifications.map(spec => (
                <div key={spec.key} className="flex justify-between py-3 border-b border-gray-100 text-sm">
                  <span className="text-gray-500">{spec.key}</span>
                  <span className="font-semibold text-gray-900">{spec.value}</span>
                </div>
              ))}
            </div>
          )}
          {activeTab === 'reviews' && (
            <div className="space-y-4">
              {[
                { name: 'Ali M.', rating: 5, text: 'Excellent product! Exactly as described. Fast delivery to Lahore.', date: '2 days ago' },
                { name: 'Saba K.', rating: 4, text: 'Very good quality. Worth the price. Will buy again.', date: '1 week ago' },
                { name: 'Usman D.', rating: 5, text: "Best purchase I've made this year. Highly recommended!", date: '2 weeks ago' },
              ].map((r, i) => (
                <div key={i} className="bg-gray-50 rounded-xl p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-8 h-8 bg-gradient-to-br from-indigo-400 to-purple-500 rounded-full flex items-center justify-center text-sm font-bold text-white">{r.name[0]}</div>
                    <span className="font-semibold text-sm">{r.name}</span>
                    <span className="text-xs text-gray-400">{r.date}</span>
                  </div>
                  <div className="flex gap-0.5 mb-2">
                    {[...Array(5)].map((_, j) => <Star key={j} size={12} className={j < r.rating ? 'fill-amber-400 text-amber-400' : 'text-gray-200'} />)}
                  </div>
                  <p className="text-sm text-gray-600">{r.text}</p>
                </div>
              ))}
            </div>
          )}
          {activeTab === 'shipping' && (
            <div className="text-gray-600 space-y-2 text-sm">
              <p>• Free standard shipping on orders above {fmtPrice(settings.freeShippingMin)}</p>
              <p>• Standard shipping: 3-5 business days ({fmtPrice(settings.shippingFee)})</p>
              <p>• Express shipping: 1-2 business days ({fmtPrice(500)})</p>
              <p>• Cash on Delivery (COD) available nationwide</p>
              <p>• 7-day hassle-free return policy</p>
              <p>• JazzCash, EasyPaisa, Bank Transfer accepted</p>
            </div>
          )}
        </div>
      </div>

      {related.length > 0 && (
        <div className="mt-12 sm:mt-16">
          <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900 mb-6">Related Products</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
            {related.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      )}
    </div>
  );
}
