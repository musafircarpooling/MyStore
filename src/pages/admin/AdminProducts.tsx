import { useState, useRef } from 'react';
import { Plus, Search, Edit, Trash2, Eye, X, ImagePlus } from 'lucide-react';
import { categories, type Product } from '@/data/store';
import { useStore } from '@/context/StoreContext';

export function AdminProducts() {
  const { products, addProduct, updateProduct, deleteProduct, fmtPrice } = useStore();
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  // Form state
  const [formName, setFormName] = useState('');
  const [formDesc, setFormDesc] = useState('');
  const [formPrice, setFormPrice] = useState('');
  const [formComparePrice, setFormComparePrice] = useState('');
  const [formCategory, setFormCategory] = useState(categories[0]);
  const [formStock, setFormStock] = useState('');
  const [formSku, setFormSku] = useState('');
  const [formImage, setFormImage] = useState('');
  const [formFeatured, setFormFeatured] = useState(false);
  const [formNewArrival, setFormNewArrival] = useState(false);
  const [formBestSeller, setFormBestSeller] = useState(false);
  const [previewImage, setPreviewImage] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const filtered = products.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase());
    const matchesCat = !categoryFilter || p.category === categoryFilter;
    return matchesSearch && matchesCat;
  });

  const openAddModal = () => {
    setEditingProduct(null);
    setFormName(''); setFormDesc(''); setFormPrice(''); setFormComparePrice('');
    setFormCategory(categories[0]); setFormStock(''); setFormSku(''); setFormImage('');
    setFormFeatured(false); setFormNewArrival(false); setFormBestSeller(false);
    setPreviewImage('');
    setShowModal(true);
  };

  const openEditModal = (p: Product) => {
    setEditingProduct(p);
    setFormName(p.name); setFormDesc(p.description); setFormPrice(String(p.price));
    setFormComparePrice(p.compareAtPrice ? String(p.compareAtPrice) : '');
    setFormCategory(p.category); setFormStock(String(p.stock)); setFormSku(p.sku);
    setFormImage(p.images[0]); setFormFeatured(!!p.featured); setFormNewArrival(!!p.newArrival);
    setFormBestSeller(!!p.bestSeller); setPreviewImage(p.images[0]);
    setShowModal(true);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const dataUrl = reader.result as string;
        setFormImage(dataUrl);
        setPreviewImage(dataUrl);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = () => {
    if (!formName.trim() || !formPrice) return;
    const productData: Partial<Product> & { id: string } = {
      id: editingProduct?.id || `prod-${Date.now()}`,
      name: formName,
      description: formDesc,
      price: Number(formPrice),
      compareAtPrice: formComparePrice ? Number(formComparePrice) : undefined,
      images: [formImage || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&h=600&fit=crop'],
      category: formCategory,
      tags: [formCategory.toLowerCase()],
      stock: Number(formStock) || 0,
      rating: editingProduct?.rating || 4.5,
      reviews: editingProduct?.reviews || 0,
      featured: formFeatured,
      newArrival: formNewArrival,
      bestSeller: formBestSeller,
      createdAt: editingProduct?.createdAt || new Date().toISOString().split('T')[0],
      sku: formSku || `SKU-${Date.now()}`,
    };

    if (editingProduct) {
      updateProduct(editingProduct.id, productData);
    } else {
      addProduct(productData as Product);
    }
    setShowModal(false);
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this product? It will be removed from the shop immediately.')) {
      deleteProduct(id);
    }
  };

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 sm:mb-8 gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-gray-900">Products</h1>
          <p className="text-sm text-gray-500 mt-1">{products.length} total products • Changes reflect on shop instantly</p>
        </div>
        <button onClick={openAddModal} className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl text-sm font-bold hover:from-indigo-700 hover:to-purple-700 transition-all shadow-lg">
          <Plus size={18} /> Add Product
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 p-3 sm:p-4 mb-4 sm:mb-6">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input type="text" placeholder="Search products..." value={search} onChange={e => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
          </div>
          <select value={categoryFilter} onChange={e => setCategoryFilter(e.target.value)}
            className="px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white">
            <option value="">All Categories</option>
            {categories.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
                <th className="text-left text-[10px] sm:text-xs font-bold text-gray-500 uppercase tracking-wider px-4 sm:px-6 py-3 sm:py-4">Product</th>
                <th className="text-left text-[10px] sm:text-xs font-bold text-gray-500 uppercase tracking-wider px-4 sm:px-6 py-3 sm:py-4 hidden sm:table-cell">Category</th>
                <th className="text-left text-[10px] sm:text-xs font-bold text-gray-500 uppercase tracking-wider px-4 sm:px-6 py-3 sm:py-4">Price</th>
                <th className="text-left text-[10px] sm:text-xs font-bold text-gray-500 uppercase tracking-wider px-4 sm:px-6 py-3 sm:py-4 hidden md:table-cell">Stock</th>
                <th className="text-left text-[10px] sm:text-xs font-bold text-gray-500 uppercase tracking-wider px-4 sm:px-6 py-3 sm:py-4 hidden lg:table-cell">Status</th>
                <th className="text-right text-[10px] sm:text-xs font-bold text-gray-500 uppercase tracking-wider px-4 sm:px-6 py-3 sm:py-4">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filtered.map(p => (
                <tr key={p.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 sm:px-6 py-3 sm:py-4">
                    <div className="flex items-center gap-3">
                      <img src={p.images[0]} alt="" className="w-10 h-10 rounded-lg object-cover" />
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-gray-900 truncate max-w-[120px] sm:max-w-[200px]">{p.name}</p>
                        <p className="text-[10px] text-gray-500">SKU: {p.sku}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 sm:px-6 py-3 sm:py-4 hidden sm:table-cell"><span className="text-[10px] font-semibold text-indigo-600 bg-indigo-50 px-2 py-1 rounded-full">{p.category}</span></td>
                  <td className="px-4 sm:px-6 py-3 sm:py-4">
                    <p className="text-sm font-bold">{fmtPrice(p.price)}</p>
                    {p.compareAtPrice && <p className="text-[10px] text-gray-400 line-through">{fmtPrice(p.compareAtPrice)}</p>}
                  </td>
                  <td className="px-4 sm:px-6 py-3 sm:py-4 hidden md:table-cell"><span className="text-sm">{p.stock}</span></td>
                  <td className="px-4 sm:px-6 py-3 sm:py-4 hidden lg:table-cell">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${p.stock > 20 ? 'bg-green-100 text-green-700' : p.stock > 0 ? 'bg-amber-100 text-amber-700' : 'bg-red-100 text-red-700'}`}>
                      {p.stock > 20 ? 'In Stock' : p.stock > 0 ? 'Low Stock' : 'Out of Stock'}
                    </span>
                  </td>
                  <td className="px-4 sm:px-6 py-3 sm:py-4 text-right">
                    <div className="flex items-center justify-end gap-0.5">
                      <button className="p-1.5 sm:p-2 hover:bg-gray-100 rounded-lg text-gray-400 hover:text-gray-600"><Eye size={14} /></button>
                      <button onClick={() => openEditModal(p)} className="p-1.5 sm:p-2 hover:bg-gray-100 rounded-lg text-gray-400 hover:text-blue-600"><Edit size={14} /></button>
                      <button onClick={() => handleDelete(p.id)} className="p-1.5 sm:p-2 hover:bg-gray-100 rounded-lg text-gray-400 hover:text-red-600"><Trash2 size={14} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filtered.length === 0 && <div className="text-center py-12 text-gray-500">No products found</div>}
      </div>

      {/* Add/Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setShowModal(false)} />
          <div className="relative bg-white rounded-2xl shadow-xl max-w-lg w-full max-h-[90vh] overflow-y-auto p-5 sm:p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-bold">{editingProduct ? 'Edit Product' : 'Add New Product'}</h2>
              <button onClick={() => setShowModal(false)} className="p-2 hover:bg-gray-100 rounded-lg"><X size={20} /></button>
            </div>
            <div className="space-y-4">
              {/* Image Upload */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Product Image</label>
                <div className="flex items-center gap-4">
                  {previewImage && (
                    <img src={previewImage} alt="Preview" className="w-20 h-20 rounded-xl object-cover border border-gray-200" />
                  )}
                  <div className="flex-1">
                    <button onClick={() => fileInputRef.current?.click()}
                      className="flex items-center gap-2 px-4 py-2.5 border-2 border-dashed border-gray-300 rounded-xl text-sm text-gray-600 hover:border-indigo-400 hover:text-indigo-600 transition-colors w-full justify-center">
                      <ImagePlus size={18} /> Upload Image
                    </button>
                    <input ref={fileInputRef} type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                    <p className="text-[10px] text-gray-400 mt-1">Or paste image URL below</p>
                  </div>
                </div>
                <input type="text" value={formImage} onChange={e => { setFormImage(e.target.value); setPreviewImage(e.target.value); }}
                  placeholder="https://example.com/image.jpg" className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 mt-2" />
              </div>

              <div><label className="block text-sm font-medium text-gray-700 mb-1">Product Name *</label><input type="text" value={formName} onChange={e => setFormName(e.target.value)} className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" placeholder="Enter product name" /></div>
              <div><label className="block text-sm font-medium text-gray-700 mb-1">Description</label><textarea rows={3} value={formDesc} onChange={e => setFormDesc(e.target.value)} className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" placeholder="Product description" /></div>
              <div className="grid grid-cols-2 gap-4">
                <div><label className="block text-sm font-medium text-gray-700 mb-1">Price (PKR) *</label><input type="number" value={formPrice} onChange={e => setFormPrice(e.target.value)} className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" placeholder="e.g. 5000" /></div>
                <div><label className="block text-sm font-medium text-gray-700 mb-1">Compare Price (PKR)</label><input type="number" value={formComparePrice} onChange={e => setFormComparePrice(e.target.value)} className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" placeholder="Original price" /></div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div><label className="block text-sm font-medium text-gray-700 mb-1">Category</label><select value={formCategory} onChange={e => setFormCategory(e.target.value)} className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white">{categories.map(c => <option key={c} value={c}>{c}</option>)}</select></div>
                <div><label className="block text-sm font-medium text-gray-700 mb-1">Stock</label><input type="number" value={formStock} onChange={e => setFormStock(e.target.value)} className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" placeholder="0" /></div>
              </div>
              <div><label className="block text-sm font-medium text-gray-700 mb-1">SKU</label><input type="text" value={formSku} onChange={e => setFormSku(e.target.value)} className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" placeholder="Auto-generated if empty" /></div>
              <div className="flex gap-4">
                <label className="flex items-center gap-2"><input type="checkbox" checked={formFeatured} onChange={e => setFormFeatured(e.target.checked)} className="rounded text-indigo-600" /><span className="text-sm text-gray-700">Featured</span></label>
                <label className="flex items-center gap-2"><input type="checkbox" checked={formNewArrival} onChange={e => setFormNewArrival(e.target.checked)} className="rounded text-indigo-600" /><span className="text-sm text-gray-700">New Arrival</span></label>
                <label className="flex items-center gap-2"><input type="checkbox" checked={formBestSeller} onChange={e => setFormBestSeller(e.target.checked)} className="rounded text-indigo-600" /><span className="text-sm text-gray-700">Best Seller</span></label>
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <button onClick={() => setShowModal(false)} className="flex-1 py-2.5 border border-gray-200 rounded-xl text-sm font-medium hover:bg-gray-50">Cancel</button>
              <button onClick={handleSave} className="flex-1 py-2.5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl text-sm font-bold hover:from-indigo-700 hover:to-purple-700">{editingProduct ? 'Update' : 'Create'} Product</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
