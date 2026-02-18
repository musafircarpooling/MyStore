import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ShoppingCart, Menu, X, Search, User, Store } from 'lucide-react';
import { useState } from 'react';
import { useCart } from '@/context/CartContext';
import { useStore } from '@/context/StoreContext';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [localSearch, setLocalSearch] = useState('');
  const { totalItems, setIsCartOpen, setSearchQuery } = useCart();
  const { settings } = useStore();
  const location = useLocation();
  const navigate = useNavigate();

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/shop', label: 'Shop' },
    { to: '/categories', label: 'Categories' },
    { to: '/deals', label: '🔥 Deals' },
    { to: '/about', label: 'About' },
  ];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (localSearch.trim()) {
      setSearchQuery(localSearch.trim());
      navigate(`/shop?q=${encodeURIComponent(localSearch.trim())}`);
      setSearchOpen(false);
      setLocalSearch('');
    }
  };

  return (
    <>
      {/* Top Bar */}
      <div className="text-white text-xs sm:text-sm py-2" style={{ background: `linear-gradient(to right, ${settings.brandColor}, ${settings.brandColor}dd)` }}>
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
          <span>{settings.announcementBar}</span>
          <div className="hidden sm:flex items-center gap-4">
            <span>📞 {settings.storePhone}</span>
            {settings.enableCOD && <span>💳 COD Available</span>}
          </div>
        </div>
      </div>

      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-lg border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo - Left side */}
            <Link to="/" className="flex items-center gap-2 flex-shrink-0">
              {settings.logoUrl ? (
                <img src={settings.logoUrl} alt={settings.storeName} className="w-9 h-9 rounded-xl object-cover shadow-lg" />
              ) : (
                <div className="w-9 h-9 rounded-xl flex items-center justify-center shadow-lg" style={{ background: `linear-gradient(135deg, ${settings.brandColor}, ${settings.brandColor}bb)` }}>
                  <Store size={18} className="text-white" />
                </div>
              )}
              <div>
                <span className="text-xl font-extrabold bg-clip-text text-transparent" style={{ backgroundImage: `linear-gradient(to right, ${settings.brandColor}, ${settings.brandColor}bb)` }}>
                  {settings.storeName}
                </span>
                <span className="hidden sm:block text-[10px] text-gray-400 -mt-1 font-medium">Premium Store</span>
              </div>
            </Link>

            {/* Desktop Nav - Center */}
            <nav className="hidden lg:flex items-center gap-1">
              {navLinks.map(link => (
                <Link key={link.to} to={link.to}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    location.pathname === link.to
                      ? 'bg-indigo-50 text-indigo-700 shadow-sm'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                  }`}>
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Right side icons */}
            <div className="flex items-center gap-1">
              {/* Search button */}
              <button onClick={() => setSearchOpen(!searchOpen)} className="p-2 rounded-lg hover:bg-gray-100 text-gray-600 transition-colors">
                <Search size={20} />
              </button>

              {/* Admin link - desktop only */}
              <Link to="/admin" className="hidden sm:flex p-2 rounded-lg hover:bg-gray-100 text-gray-600 transition-colors" title="Admin Dashboard">
                <User size={20} />
              </Link>

              {/* Cart button */}
              <button onClick={() => setIsCartOpen(true)} className="relative p-2 rounded-lg hover:bg-gray-100 text-gray-600 transition-colors">
                <ShoppingCart size={20} />
                {totalItems > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-5 h-5 text-white text-[10px] rounded-full flex items-center justify-center font-bold animate-pulse-glow" style={{ backgroundColor: settings.brandColor }}>
                    {totalItems}
                  </span>
                )}
              </button>

              {/* Mobile hamburger - far right */}
              <button onClick={() => setMobileOpen(!mobileOpen)} className="lg:hidden p-2 rounded-lg hover:bg-gray-100 ml-1">
                {mobileOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>

          {/* Search Bar - expandable */}
          {searchOpen && (
            <div className="pb-4 animate-slide-down">
              <form onSubmit={handleSearch} className="relative">
                <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input type="text" value={localSearch} onChange={e => setLocalSearch(e.target.value)}
                  placeholder="Search products, brands, categories..."
                  className="w-full pl-10 pr-20 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-sm" autoFocus />
                <button type="submit" className="absolute right-2 top-1/2 -translate-y-1/2 px-4 py-1.5 text-white rounded-lg text-sm font-medium hover:opacity-90 transition-colors" style={{ backgroundColor: settings.brandColor }}>
                  Search
                </button>
              </form>
            </div>
          )}
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-gray-100 bg-white animate-slide-down">
            <nav className="px-4 py-2 space-y-1">
              {navLinks.map(link => (
                <Link key={link.to} to={link.to} onClick={() => setMobileOpen(false)}
                  className={`block px-4 py-2.5 rounded-lg text-sm font-medium ${
                    location.pathname === link.to ? 'bg-indigo-50 text-indigo-700' : 'text-gray-600 hover:bg-gray-50'
                  }`}>
                  {link.label}
                </Link>
              ))}
              <Link to="/wishlist" onClick={() => setMobileOpen(false)} className="block px-4 py-2.5 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50">
                ❤️ Wishlist
              </Link>
              <Link to="/admin" onClick={() => setMobileOpen(false)} className="block px-4 py-2.5 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50">
                ⚙️ Admin Dashboard
              </Link>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
