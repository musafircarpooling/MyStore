import { Link } from 'react-router-dom';
import { useStore } from '@/context/StoreContext';
import { ArrowRight } from 'lucide-react';

export function Categories() {
  const { products, storeCategories } = useStore();
  const activeCategories = storeCategories.filter(c => c.active).sort((a, b) => a.order - b.order);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 animate-fade-in">
      <div className="text-center mb-8 sm:mb-12">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900">Shop by Category</h1>
        <p className="text-gray-500 mt-2 text-sm">Find exactly what you're looking for</p>
      </div>

      {activeCategories.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-gray-400 text-lg">No categories available</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {activeCategories.map(cat => {
            const catProducts = products.filter(p => p.category === cat.name);
            return (
              <Link to={`/shop?category=${cat.name}`} key={cat.id}
                className={`bg-gradient-to-br ${cat.color} rounded-2xl p-6 sm:p-8 text-white hover:shadow-xl transition-all hover:-translate-y-1 group relative overflow-hidden`}>
                {cat.image && (
                  <img src={cat.image} alt="" className="absolute inset-0 w-full h-full object-cover opacity-15" />
                )}
                <div className="relative">
                  <span className="text-3xl mb-2 block">{cat.icon}</span>
                  <h2 className="text-xl sm:text-2xl font-extrabold">{cat.name}</h2>
                  <p className="text-white/70 mt-1 sm:mt-2 text-sm">{cat.description}</p>
                  <p className="text-white/50 text-xs mt-1">{catProducts.length} products</p>
                  <div className="flex items-center gap-2 mt-3 sm:mt-4 text-sm font-semibold group-hover:gap-3 transition-all">
                    Browse Collection <ArrowRight size={16} />
                  </div>
                  <div className="flex gap-2 mt-3 sm:mt-4">
                    {catProducts.slice(0, 3).map(p => (
                      <img key={p.id} src={p.images[0]} alt="" className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg object-cover border-2 border-white/30" />
                    ))}
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
