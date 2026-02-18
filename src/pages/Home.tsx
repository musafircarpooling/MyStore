import { Link } from 'react-router-dom';
import { ArrowRight, Truck, Shield, RotateCcw, Headphones, Star, ChevronLeft, ChevronRight, Quote, Zap, Clock } from 'lucide-react';
import { testimonials } from '@/data/store';
import { ProductCard } from '@/components/store/ProductCard';
import { useStore } from '@/context/StoreContext';
import { useState, useEffect, useCallback } from 'react';

export function Home() {
  const { products, fmtPrice, settings, sliderImages, storeCategories } = useStore();
  const activeSlides = sliderImages.filter(s => s.active);
  const featured = products.filter(p => p.featured);
  const topRated = [...products].sort((a, b) => b.rating - a.rating).slice(0, 4);
  const newArrivals = products.filter(p => p.newArrival).slice(0, 4);
  const bestSellers = products.filter(p => p.bestSeller).slice(0, 4);
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = useCallback(() => {
    if (activeSlides.length === 0) return;
    setCurrentSlide(prev => (prev + 1) % activeSlides.length);
  }, [activeSlides.length]);

  const prevSlide = () => {
    if (activeSlides.length === 0) return;
    setCurrentSlide(prev => (prev - 1 + activeSlides.length) % activeSlides.length);
  };

  useEffect(() => {
    if (activeSlides.length === 0) return;
    const timer = setInterval(nextSlide, 5000);
    return () => clearInterval(timer);
  }, [nextSlide, activeSlides.length]);

  // Reset current slide if it goes out of bounds
  useEffect(() => {
    if (currentSlide >= activeSlides.length && activeSlides.length > 0) {
      setCurrentSlide(0);
    }
  }, [activeSlides.length, currentSlide]);

  const [timeLeft, setTimeLeft] = useState({ hours: 12, minutes: 45, seconds: 30 });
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
    <div>
      {/* Hero Slider - reads from StoreContext (admin-managed) */}
      {activeSlides.length > 0 && (
        <section className="relative overflow-hidden group cursor-pointer">
          <div className="relative h-[280px] sm:h-[400px] md:h-[480px]">
            {activeSlides.map((slide, i) => (
              <div key={slide.id}
                className={`absolute inset-0 transition-all duration-700 ${i === currentSlide ? 'opacity-100 scale-100' : 'opacity-0 scale-105'}`}>
                <img src={slide.image} alt={slide.title} className="w-full h-full object-cover" />
                <div className={`absolute inset-0 bg-gradient-to-r ${slide.gradient}`} />
                <div className="absolute inset-0 flex items-center">
                  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                    <div className={`max-w-xl transition-all duration-700 delay-200 ${i === currentSlide ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
                      <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight drop-shadow-lg">
                        {slide.title}
                      </h1>
                      <p className="mt-3 sm:mt-4 text-base sm:text-lg text-white/80 max-w-md">{slide.subtitle}</p>
                      <Link to="/shop" className="inline-flex items-center gap-2 mt-4 sm:mt-6 px-6 sm:px-8 py-3 sm:py-3.5 bg-white text-gray-900 rounded-xl font-bold hover:bg-gray-100 transition-colors shadow-xl text-sm sm:text-base">
                        {slide.cta} <ArrowRight size={18} />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
            {activeSlides.length > 1 && (
              <>
                <button onClick={prevSlide} className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/40 transition-all opacity-0 group-hover:opacity-100 group-active:opacity-100 pointer-events-none group-hover:pointer-events-auto group-active:pointer-events-auto scale-75 group-hover:scale-100">
                  <ChevronLeft size={20} />
                </button>
                <button onClick={nextSlide} className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/40 transition-all opacity-0 group-hover:opacity-100 group-active:opacity-100 pointer-events-none group-hover:pointer-events-auto group-active:pointer-events-auto scale-75 group-hover:scale-100">
                  <ChevronRight size={20} />
                </button>
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                  {activeSlides.map((_, i) => (
                    <button key={i} onClick={() => setCurrentSlide(i)}
                      className={`h-2 rounded-full transition-all duration-300 ${i === currentSlide ? 'w-8 bg-white' : 'w-2 bg-white/50 hover:bg-white/70'}`} />
                  ))}
                </div>
              </>
            )}
          </div>
        </section>
      )}

      {/* Features Strip */}
      <section className="py-4 sm:py-6 bg-white border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-8">
            {[
              { icon: Truck, title: 'Free Delivery', desc: `Orders above ${fmtPrice(settings.freeShippingMin)}`, color: 'text-emerald-600 bg-emerald-50' },
              { icon: Shield, title: 'Secure Payment', desc: 'JazzCash, EasyPaisa, COD', color: 'text-blue-600 bg-blue-50' },
              { icon: RotateCcw, title: 'Easy Returns', desc: '7-day return policy', color: 'text-orange-600 bg-orange-50' },
              { icon: Headphones, title: '24/7 Support', desc: 'WhatsApp & Call', color: 'text-purple-600 bg-purple-50' },
            ].map(f => (
              <div key={f.title} className="flex items-center gap-3">
                <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-xl ${f.color} flex items-center justify-center flex-shrink-0`}>
                  <f.icon size={20} />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 text-xs sm:text-sm">{f.title}</h3>
                  <p className="text-[10px] sm:text-xs text-gray-500">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Flash Sale */}
      <section className="py-8 sm:py-12 bg-gradient-to-r from-red-600 via-rose-600 to-pink-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-3 text-white">
              <Zap size={28} className="animate-pulse" />
              <div>
                <h2 className="text-xl sm:text-2xl font-extrabold">Flash Sale</h2>
                <p className="text-white/70 text-sm">Hurry up! Limited time offer</p>
              </div>
            </div>
            <div className="flex items-center gap-2 text-white">
              <Clock size={18} />
              <span className="text-sm font-medium">Ends in:</span>
              {[
                { val: timeLeft.hours, label: 'Hrs' },
                { val: timeLeft.minutes, label: 'Min' },
                { val: timeLeft.seconds, label: 'Sec' },
              ].map((t, i) => (
                <div key={i} className="flex items-center gap-1">
                  <span className="bg-white text-red-600 font-extrabold text-lg sm:text-xl px-2.5 py-1 rounded-lg min-w-[44px] text-center">
                    {String(t.val).padStart(2, '0')}
                  </span>
                  <span className="text-white/70 text-xs">{t.label}</span>
                  {i < 2 && <span className="text-white font-bold text-xl ml-1">:</span>}
                </div>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {products.filter(p => p.compareAtPrice).slice(0, 4).map(p => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* Categories - Dynamic from Admin */}
      <section className="py-10 sm:py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-6 sm:mb-8">
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900">Shop by Category</h2>
              <p className="text-gray-500 text-sm mt-1">Browse our popular categories</p>
            </div>
            <Link to="/categories" className="text-sm font-semibold text-indigo-600 hover:text-indigo-700 flex items-center gap-1">
              View All <ArrowRight size={16} />
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4">
            {storeCategories.filter(c => c.active && c.featured).sort((a, b) => a.order - b.order).slice(0, 8).map(cat => {
              const count = products.filter(p => p.category === cat.name).length;
              return (
                <Link to={`/shop?category=${cat.name}`} key={cat.id}
                  className={`bg-gradient-to-br ${cat.color} rounded-2xl p-4 sm:p-6 text-white hover:shadow-xl transition-all hover:-translate-y-1 group relative overflow-hidden`}>
                  {cat.image && <img src={cat.image} alt="" className="absolute inset-0 w-full h-full object-cover opacity-15" />}
                  <div className="relative">
                    <span className="text-2xl mb-1 block">{cat.icon}</span>
                    <h3 className="font-bold text-base sm:text-lg">{cat.name}</h3>
                    <p className="text-xs sm:text-sm text-white/70 mt-1">{count} products</p>
                    <ArrowRight size={16} className="mt-2 opacity-0 group-hover:opacity-100 translate-x-0 group-hover:translate-x-1 transition-all" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* New Arrivals */}
      {newArrivals.length > 0 && (
        <section className="py-10 sm:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-6 sm:mb-8">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="w-8 h-1 bg-emerald-500 rounded-full" />
                  <span className="text-sm font-semibold text-emerald-600">Just In</span>
                </div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900">New Arrivals</h2>
              </div>
              <Link to="/shop" className="text-sm font-semibold text-indigo-600 hover:text-indigo-700 flex items-center gap-1">
                View All <ArrowRight size={16} />
              </Link>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
              {newArrivals.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          </div>
        </section>
      )}

      {/* Featured Products */}
      <section className="py-10 sm:py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-6 sm:mb-8">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="w-8 h-1 bg-indigo-500 rounded-full" />
                <span className="text-sm font-semibold text-indigo-600">Curated</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900">Featured Products</h2>
            </div>
            <Link to="/shop" className="text-sm font-semibold text-indigo-600 hover:text-indigo-700 flex items-center gap-1">
              View All <ArrowRight size={16} />
            </Link>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
            {featured.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      </section>

      {/* Promo Banner */}
      <section className="py-10 sm:py-16 bg-gradient-to-r from-gray-900 via-indigo-900 to-purple-900 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-400 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-purple-400 rounded-full blur-3xl" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
          <span className="inline-block px-4 py-1.5 bg-white/10 backdrop-blur-sm rounded-full text-white text-sm font-medium mb-4">
            🎉 Limited Time Offer
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white mb-4">Summer Sale Up to 70% Off</h2>
          <p className="text-gray-400 mb-6 sm:mb-8 max-w-md mx-auto text-sm sm:text-base">Don't miss out on our biggest sale of the year. Use code <span className="text-yellow-400 font-bold">SAVE10</span> for extra 10% off!</p>
          <Link to="/shop" className="inline-flex items-center gap-2 px-6 sm:px-8 py-3 sm:py-3.5 bg-gradient-to-r from-yellow-400 to-amber-500 text-gray-900 rounded-xl font-bold hover:from-yellow-500 hover:to-amber-600 transition-colors shadow-xl text-sm sm:text-base">
            Shop the Sale <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* Best Sellers */}
      {bestSellers.length > 0 && (
        <section className="py-10 sm:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-6 sm:mb-8">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="w-8 h-1 bg-amber-500 rounded-full" />
                  <span className="text-sm font-semibold text-amber-600">Popular</span>
                </div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900">Best Sellers</h2>
              </div>
              <Link to="/shop" className="text-sm font-semibold text-indigo-600 hover:text-indigo-700 flex items-center gap-1">
                View All <ArrowRight size={16} />
              </Link>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
              {bestSellers.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          </div>
        </section>
      )}

      {/* Top Rated */}
      <section className="py-10 sm:py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-6 sm:mb-8">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="w-8 h-1 bg-yellow-400 rounded-full" />
                <span className="text-sm font-semibold text-yellow-600">⭐ Top Rated</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900">Customers' Favorites</h2>
            </div>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
            {topRated.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-10 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 sm:mb-10">
            <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900">What Our Customers Say</h2>
            <p className="text-gray-500 mt-1 text-sm">Trusted by thousands of happy customers across Pakistan</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {testimonials.map((t, i) => (
              <div key={i} className="bg-gray-50 rounded-2xl p-5 sm:p-6 hover:shadow-lg transition-shadow border border-gray-100">
                <Quote size={20} className="text-indigo-300 mb-3" />
                <p className="text-sm text-gray-600 leading-relaxed mb-4">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-indigo-400 to-purple-500 rounded-full flex items-center justify-center text-white text-sm font-bold">
                    {t.avatar}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-900">{t.name}</p>
                    <p className="text-xs text-gray-500">{t.location}</p>
                  </div>
                </div>
                <div className="flex gap-0.5 mt-3">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} size={12} className={j < t.rating ? 'fill-amber-400 text-amber-400' : 'text-gray-200'} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-10 sm:py-16" style={{ background: `linear-gradient(to right, ${settings.brandColor}, ${settings.brandColor}bb)` }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 text-center text-white">
            {[
              { value: '50,000+', label: 'Happy Customers' },
              { value: `${products.length}+`, label: 'Products' },
              { value: '100+', label: 'Cities Covered' },
              { value: '4.8/5', label: 'Customer Rating' },
            ].map(s => (
              <div key={s.label}>
                <p className="text-2xl sm:text-3xl md:text-4xl font-extrabold">{s.value}</p>
                <p className="text-xs sm:text-sm text-white/70 mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-10 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 rounded-3xl p-6 sm:p-8 md:p-12 text-center border border-indigo-100">
            <span className="inline-block px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-xs font-semibold mb-3">📧 Newsletter</span>
            <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-gray-900">Stay in the Loop</h2>
            <p className="text-gray-500 mt-2 max-w-md mx-auto text-sm">Subscribe to get exclusive deals, new arrivals updates, and {fmtPrice(500)} off your first order!</p>
            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto mt-5 sm:mt-6">
              <input type="email" placeholder="Enter your email" className="flex-1 px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm" />
              <button className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-bold hover:from-indigo-700 hover:to-purple-700 transition-all text-sm shadow-lg">
                Subscribe
              </button>
            </div>
            <p className="text-xs text-gray-400 mt-3">No spam, unsubscribe anytime</p>
          </div>
        </div>
      </section>
    </div>
  );
}
