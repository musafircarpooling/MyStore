import { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, X, Search } from 'lucide-react';
import { ProductCard } from '@/components/store/ProductCard';
import { useCart } from '@/context/CartContext';
import { useStore } from '@/context/StoreContext';

export function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [showFilters, setShowFilters] = useState(false);
  const { searchQuery, setSearchQuery } = useCart();
  const { products, fmtPrice, storeCategories } = useStore();
  const activeCategories = storeCategories.filter(c => c.active).sort((a, b) => a.order - b.order);

  const categoryFilter = searchParams.get('category') || '';
  const sortBy = searchParams.get('sort') || 'featured';
  const urlQuery = searchParams.get('q') || '';
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 50000]);
  const [ratingFilter, setRatingFilter] = useState(0);
  const [localSearch, setLocalSearch] = useState(urlQuery || searchQuery);

  useEffect(() => {
    if (urlQuery) {
      setLocalSearch(urlQuery);
      setSearchQuery(urlQuery);
    }
  }, [urlQuery, setSearchQuery]);

  const filteredProducts = useMemo(() => {
    let filtered = [...products];
    if (categoryFilter) filtered = filtered.filter(p => p.category === categoryFilter);
    const q = localSearch || searchQuery;
    if (q) filtered = filtered.filter(p =>
      p.name.toLowerCase().includes(q.toLowerCase()) ||
      p.description.toLowerCase().includes(q.toLowerCase()) ||
      p.category.toLowerCase().includes(q.toLowerCase()) ||
      p.tags.some(t => t.toLowerCase().includes(q.toLowerCase()))
    );
    filtered = filtered.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1]);
    if (ratingFilter > 0) filtered = filtered.filter(p => p.rating >= ratingFilter);

    switch (sortBy) {
      case 'price-low': return filtered.sort((a, b) => a.price - b.price);
      case 'price-high': return filtered.sort((a, b) => b.price - a.price);
      case 'rating': return filtered.sort((a, b) => b.rating - a.rating);
      case 'newest': return filtered.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
      case 'popular': return filtered.sort((a, b) => b.reviews - a.reviews);
      default: return filtered.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
    }
  }, [products, categoryFilter, sortBy, localSearch, searchQuery, priceRange, ratingFilter]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchQuery(localSearch);
  };

  const clearAllFilters = () => {
    searchParams.delete('category');
    searchParams.delete('sort');
    searchParams.delete('q');
    setSearchParams(searchParams);
    setPriceRange([0, 50000]);
    setRatingFilter(0);
    setLocalSearch('');
    setSearchQuery('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-gray-900">
            {categoryFilter || (localSearch ? `Results for "${localSearch}"` : 'All Products')}
          </h1>
          <p className="text-sm text-gray-500 mt-0.5">{filteredProducts.length} products found</p>
        </div>
        <div className="flex items-center gap-2 sm:gap-3">
          <button onClick={() => setShowFilters(!showFilters)} className="lg:hidden flex items-center gap-2 px-3 py-2 border border-gray-200 rounded-xl text-sm font-medium hover:bg-gray-50">
            <SlidersHorizontal size={16} /> Filters
          </button>
          <select value={sortBy} onChange={e => { searchParams.set('sort', e.target.value); setSearchParams(searchParams); }}
            className="px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white">
            <option value="featured">Featured</option>
            <option value="newest">Newest</option>
            <option value="popular">Most Popular</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="rating">Top Rated</option>
          </select>
        </div>
      </div>

      <div className="flex gap-6 lg:gap-8">
        <aside className={`${showFilters ? 'fixed inset-0 z-50 bg-white p-6 overflow-y-auto' : 'hidden'} lg:block lg:static lg:w-60 lg:flex-shrink-0`}>
          <div className="flex items-center justify-between lg:hidden mb-4">
            <h2 className="text-lg font-bold">Filters</h2>
            <button onClick={() => setShowFilters(false)} className="p-2 hover:bg-gray-100 rounded-lg"><X size={20} /></button>
          </div>

          <div className="space-y-6">
            <form onSubmit={handleSearch}>
              <div className="relative">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input type="text" value={localSearch} onChange={e => setLocalSearch(e.target.value)}
                  placeholder="Search..." className="w-full pl-9 pr-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
              </div>
            </form>

            <div>
              <h3 className="font-bold text-gray-900 mb-3 text-sm">Categories</h3>
              <div className="space-y-1">
                <button onClick={() => { searchParams.delete('category'); setSearchParams(searchParams); }}
                  className={`block w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${!categoryFilter ? 'bg-indigo-50 text-indigo-700 font-semibold' : 'text-gray-600 hover:bg-gray-50'}`}>
                  All Products
                </button>
                {activeCategories.map(cat => (
                  <button key={cat.id}
                    onClick={() => { searchParams.set('category', cat.name); setSearchParams(searchParams); setShowFilters(false); }}
                    className={`flex items-center gap-2 w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${categoryFilter === cat.name ? 'bg-indigo-50 text-indigo-700 font-semibold' : 'text-gray-600 hover:bg-gray-50'}`}>
                    <span className="text-base">{cat.icon}</span>
                    {cat.name} <span className="text-gray-400 ml-auto">({products.filter(p => p.category === cat.name).length})</span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-bold text-gray-900 mb-3 text-sm">Price Range (PKR)</h3>
              <div className="space-y-3">
                <input type="range" min="0" max="50000" step="500" value={priceRange[1]} onChange={e => setPriceRange([priceRange[0], Number(e.target.value)])}
                  className="w-full accent-indigo-600" />
                <div className="flex items-center gap-2 text-sm text-gray-600 font-medium">
                  <span>{fmtPrice(priceRange[0])}</span>
                  <span className="text-gray-300">—</span>
                  <span>{fmtPrice(priceRange[1])}</span>
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-bold text-gray-900 mb-3 text-sm">Rating</h3>
              <div className="space-y-1.5">
                {[4, 3, 2, 1].map(r => (
                  <button key={r} onClick={() => setRatingFilter(ratingFilter === r ? 0 : r)}
                    className={`flex items-center gap-2 w-full text-left px-3 py-1.5 rounded-lg text-sm transition-colors ${ratingFilter === r ? 'bg-amber-50 text-amber-700 font-medium' : 'text-gray-600 hover:bg-gray-50'}`}>
                    {'★'.repeat(r)}{'☆'.repeat(5 - r)} & up
                  </button>
                ))}
              </div>
            </div>

            <button onClick={clearAllFilters} className="w-full py-2 text-sm font-medium text-red-600 hover:bg-red-50 rounded-xl transition-colors border border-red-200">
              Clear All Filters
            </button>
          </div>
        </aside>

        <div className="flex-1">
          {filteredProducts.length === 0 ? (
            <div className="text-center py-16 animate-fade-in">
              <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search size={32} className="text-gray-300" />
              </div>
              <p className="text-gray-500 text-lg font-semibold">No products found</p>
              <p className="text-gray-400 text-sm mt-1">Try adjusting your filters or search query</p>
              <button onClick={clearAllFilters} className="mt-4 px-6 py-2 bg-indigo-600 text-white rounded-xl text-sm font-medium hover:bg-indigo-700">
                Clear Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5">
              {filteredProducts.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
