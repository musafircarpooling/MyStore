import { useState } from 'react';
import { useStore, type StoreCategory } from '@/context/StoreContext';
import { Plus, Edit2, Trash2, X, ChevronUp, ChevronDown, Eye, EyeOff, Star, StarOff, Save, FolderOpen } from 'lucide-react';

const gradientOptions = [
  { label: 'Indigo → Blue', value: 'from-indigo-500 to-blue-600' },
  { label: 'Pink → Rose', value: 'from-pink-500 to-rose-600' },
  { label: 'Emerald → Teal', value: 'from-emerald-500 to-teal-600' },
  { label: 'Amber → Orange', value: 'from-amber-500 to-orange-600' },
  { label: 'Violet → Purple', value: 'from-violet-500 to-purple-600' },
  { label: 'Cyan → Blue', value: 'from-cyan-500 to-blue-600' },
  { label: 'Red → Pink', value: 'from-red-500 to-pink-600' },
  { label: 'Lime → Green', value: 'from-lime-500 to-green-600' },
  { label: 'Rose → Fuchsia', value: 'from-rose-500 to-fuchsia-600' },
  { label: 'Sky → Indigo', value: 'from-sky-500 to-indigo-600' },
  { label: 'Orange → Red', value: 'from-orange-500 to-red-600' },
  { label: 'Teal → Cyan', value: 'from-teal-500 to-cyan-600' },
];

const iconOptions = ['💻', '👕', '🏡', '⚽', '📚', '💄', '🧸', '👜', '🎮', '🍕', '🎵', '🚗', '💍', '🩺', '🎓', '📱', '🏋️', '🎨', '✈️', '🧴', '🛒', '⌚', '🎁', '🏠'];

const emptyCategory: Omit<StoreCategory, 'id' | 'order'> = {
  name: '',
  description: '',
  image: '',
  icon: '🛒',
  color: 'from-indigo-500 to-blue-600',
  active: true,
  featured: false,
};

export function AdminCategories() {
  const { storeCategories, addCategory, updateCategory, deleteCategory, reorderCategories, products } = useStore();
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(emptyCategory);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);
  const [imagePreview, setImagePreview] = useState('');

  const sorted = [...storeCategories].sort((a, b) => a.order - b.order);
  const activeCount = storeCategories.filter(c => c.active).length;
  const featuredCount = storeCategories.filter(c => c.featured).length;

  const openAdd = () => {
    setEditingId(null);
    setForm(emptyCategory);
    setImagePreview('');
    setShowModal(true);
  };

  const openEdit = (cat: StoreCategory) => {
    setEditingId(cat.id);
    setForm({ name: cat.name, description: cat.description, image: cat.image, icon: cat.icon, color: cat.color, active: cat.active, featured: cat.featured });
    setImagePreview(cat.image);
    setShowModal(true);
  };

  const handleSave = () => {
    if (!form.name.trim()) return;
    if (editingId) {
      updateCategory(editingId, form);
    } else {
      const newCat: StoreCategory = {
        ...form,
        id: `cat-${Date.now()}`,
        order: storeCategories.length + 1,
      };
      addCategory(newCat);
    }
    setShowModal(false);
    setForm(emptyCategory);
    setEditingId(null);
  };

  const handleDelete = (id: string) => {
    deleteCategory(id);
    setDeleteConfirm(null);
  };

  const moveUp = (index: number) => {
    if (index === 0) return;
    const newList = [...sorted];
    const temp = newList[index].order;
    newList[index] = { ...newList[index], order: newList[index - 1].order };
    newList[index - 1] = { ...newList[index - 1], order: temp };
    reorderCategories(newList);
  };

  const moveDown = (index: number) => {
    if (index === sorted.length - 1) return;
    const newList = [...sorted];
    const temp = newList[index].order;
    newList[index] = { ...newList[index], order: newList[index + 1].order };
    newList[index + 1] = { ...newList[index + 1], order: temp };
    reorderCategories(newList);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const url = reader.result as string;
        setForm(prev => ({ ...prev, image: url }));
        setImagePreview(url);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-extrabold text-gray-900">Categories</h1>
          <p className="text-sm text-gray-500 mt-1">Manage your store categories - changes reflect on store instantly</p>
        </div>
        <button onClick={openAdd}
          className="flex items-center gap-2 px-4 py-2.5 bg-indigo-600 text-white rounded-xl font-semibold hover:bg-indigo-700 transition-colors text-sm shadow-lg shadow-indigo-200">
          <Plus size={18} /> Add Category
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="bg-white rounded-xl p-4 border border-gray-100">
          <p className="text-2xl font-extrabold text-gray-900">{storeCategories.length}</p>
          <p className="text-xs text-gray-500">Total Categories</p>
        </div>
        <div className="bg-white rounded-xl p-4 border border-gray-100">
          <p className="text-2xl font-extrabold text-emerald-600">{activeCount}</p>
          <p className="text-xs text-gray-500">Active</p>
        </div>
        <div className="bg-white rounded-xl p-4 border border-gray-100">
          <p className="text-2xl font-extrabold text-amber-600">{featuredCount}</p>
          <p className="text-xs text-gray-500">Featured</p>
        </div>
      </div>

      {/* Categories List */}
      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
        <div className="hidden md:grid grid-cols-12 gap-4 px-6 py-3 bg-gray-50 text-xs font-semibold text-gray-500 uppercase tracking-wider border-b">
          <div className="col-span-1">Order</div>
          <div className="col-span-1">Icon</div>
          <div className="col-span-3">Name</div>
          <div className="col-span-2">Products</div>
          <div className="col-span-1">Featured</div>
          <div className="col-span-1">Status</div>
          <div className="col-span-1">Preview</div>
          <div className="col-span-2 text-right">Actions</div>
        </div>

        {sorted.length === 0 ? (
          <div className="p-12 text-center">
            <FolderOpen size={48} className="text-gray-200 mx-auto mb-3" />
            <p className="text-gray-400 font-medium">No categories yet</p>
            <p className="text-sm text-gray-300 mt-1">Add your first category to get started</p>
          </div>
        ) : (
          sorted.map((cat, index) => {
            const productCount = products.filter(p => p.category === cat.name).length;
            return (
              <div key={cat.id} className="grid grid-cols-2 md:grid-cols-12 gap-3 md:gap-4 px-4 md:px-6 py-4 border-b border-gray-50 hover:bg-gray-50/50 transition-colors items-center">
                {/* Order Controls */}
                <div className="col-span-1 hidden md:flex items-center gap-1">
                  <div className="flex flex-col">
                    <button onClick={() => moveUp(index)} disabled={index === 0}
                      className="p-0.5 hover:bg-gray-200 rounded disabled:opacity-20 disabled:cursor-not-allowed">
                      <ChevronUp size={14} />
                    </button>
                    <button onClick={() => moveDown(index)} disabled={index === sorted.length - 1}
                      className="p-0.5 hover:bg-gray-200 rounded disabled:opacity-20 disabled:cursor-not-allowed">
                      <ChevronDown size={14} />
                    </button>
                  </div>
                  <span className="text-xs text-gray-400 font-mono">#{cat.order}</span>
                </div>

                {/* Icon */}
                <div className="col-span-1 hidden md:block">
                  <span className="text-2xl">{cat.icon}</span>
                </div>

                {/* Name & Description */}
                <div className="col-span-1 md:col-span-3">
                  <div className="flex items-center gap-2 md:block">
                    <span className="text-xl md:hidden">{cat.icon}</span>
                    <div>
                      <p className="font-semibold text-gray-900 text-sm">{cat.name}</p>
                      <p className="text-xs text-gray-400 line-clamp-1 hidden sm:block">{cat.description}</p>
                    </div>
                  </div>
                </div>

                {/* Product Count */}
                <div className="hidden md:block col-span-2">
                  <span className="inline-flex items-center gap-1 px-2 py-1 bg-gray-100 rounded-lg text-xs font-medium text-gray-600">
                    📦 {productCount} products
                  </span>
                </div>

                {/* Featured Toggle */}
                <div className="hidden md:block col-span-1">
                  <button onClick={() => updateCategory(cat.id, { featured: !cat.featured })}
                    className={`p-1.5 rounded-lg transition-colors ${cat.featured ? 'text-amber-500 bg-amber-50 hover:bg-amber-100' : 'text-gray-300 hover:bg-gray-100'}`}>
                    {cat.featured ? <Star size={16} className="fill-current" /> : <StarOff size={16} />}
                  </button>
                </div>

                {/* Status Toggle */}
                <div className="hidden md:block col-span-1">
                  <button onClick={() => updateCategory(cat.id, { active: !cat.active })}
                    className={`p-1.5 rounded-lg transition-colors ${cat.active ? 'text-emerald-600 bg-emerald-50 hover:bg-emerald-100' : 'text-gray-300 hover:bg-gray-100'}`}>
                    {cat.active ? <Eye size={16} /> : <EyeOff size={16} />}
                  </button>
                </div>

                {/* Color Preview */}
                <div className="hidden md:block col-span-1">
                  <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${cat.color}`} />
                </div>

                {/* Actions */}
                <div className="col-span-1 md:col-span-2 flex items-center justify-end gap-1">
                  {/* Mobile toggles */}
                  <div className="flex md:hidden gap-1 mr-1">
                    <button onClick={() => updateCategory(cat.id, { featured: !cat.featured })}
                      className={`p-1.5 rounded-lg ${cat.featured ? 'text-amber-500' : 'text-gray-300'}`}>
                      {cat.featured ? <Star size={14} className="fill-current" /> : <StarOff size={14} />}
                    </button>
                    <button onClick={() => updateCategory(cat.id, { active: !cat.active })}
                      className={`p-1.5 rounded-lg ${cat.active ? 'text-emerald-600' : 'text-gray-300'}`}>
                      {cat.active ? <Eye size={14} /> : <EyeOff size={14} />}
                    </button>
                  </div>
                  <button onClick={() => openEdit(cat)}
                    className="p-2 text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors">
                    <Edit2 size={15} />
                  </button>
                  {deleteConfirm === cat.id ? (
                    <div className="flex items-center gap-1">
                      <button onClick={() => handleDelete(cat.id)}
                        className="px-2 py-1 bg-red-600 text-white rounded text-xs font-medium">Yes</button>
                      <button onClick={() => setDeleteConfirm(null)}
                        className="px-2 py-1 bg-gray-200 text-gray-700 rounded text-xs font-medium">No</button>
                    </div>
                  ) : (
                    <button onClick={() => setDeleteConfirm(cat.id)}
                      className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors">
                      <Trash2 size={15} />
                    </button>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Add/Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={() => setShowModal(false)}>
          <div className="bg-white rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between p-5 border-b border-gray-100">
              <h2 className="text-lg font-bold text-gray-900">{editingId ? 'Edit Category' : 'Add New Category'}</h2>
              <button onClick={() => setShowModal(false)} className="p-2 hover:bg-gray-100 rounded-lg"><X size={18} /></button>
            </div>

            <div className="p-5 space-y-5">
              {/* Live Preview Card */}
              <div className={`bg-gradient-to-br ${form.color} rounded-2xl p-5 text-white relative overflow-hidden`}>
                {form.image && <img src={imagePreview || form.image} alt="" className="absolute inset-0 w-full h-full object-cover opacity-20" />}
                <div className="relative">
                  <span className="text-3xl mb-2 block">{form.icon}</span>
                  <h3 className="text-xl font-extrabold">{form.name || 'Category Name'}</h3>
                  <p className="text-white/70 text-sm mt-1">{form.description || 'Category description...'}</p>
                  <div className="flex items-center gap-2 mt-3">
                    {form.active && <span className="px-2 py-0.5 bg-white/20 rounded-full text-xs">Active</span>}
                    {form.featured && <span className="px-2 py-0.5 bg-amber-400/30 rounded-full text-xs">⭐ Featured</span>}
                  </div>
                </div>
              </div>

              {/* Name */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Category Name *</label>
                <input type="text" value={form.name} onChange={e => setForm(prev => ({ ...prev, name: e.target.value }))}
                  placeholder="e.g. Electronics" className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Description</label>
                <textarea value={form.description} onChange={e => setForm(prev => ({ ...prev, description: e.target.value }))}
                  placeholder="Brief description..." rows={2}
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none" />
              </div>

              {/* Icon Picker */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Icon</label>
                <div className="flex flex-wrap gap-2">
                  {iconOptions.map(icon => (
                    <button key={icon} onClick={() => setForm(prev => ({ ...prev, icon }))}
                      className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg transition-all ${form.icon === icon ? 'bg-indigo-100 ring-2 ring-indigo-500 scale-110' : 'bg-gray-50 hover:bg-gray-100'}`}>
                      {icon}
                    </button>
                  ))}
                </div>
              </div>

              {/* Color/Gradient Picker */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Gradient Color</label>
                <div className="grid grid-cols-4 sm:grid-cols-6 gap-2">
                  {gradientOptions.map(g => (
                    <button key={g.value} onClick={() => setForm(prev => ({ ...prev, color: g.value }))}
                      className={`h-10 rounded-xl bg-gradient-to-br ${g.value} transition-all ${form.color === g.value ? 'ring-2 ring-offset-2 ring-indigo-500 scale-110' : 'hover:scale-105'}`}
                      title={g.label} />
                  ))}
                </div>
              </div>

              {/* Image Upload */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Category Image</label>
                <div className="space-y-2">
                  <input type="file" accept="image/*" onChange={handleImageUpload}
                    className="w-full text-sm text-gray-500 file:mr-3 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-medium file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100" />
                  <div className="text-xs text-gray-400">— or paste image URL —</div>
                  <input type="text" value={form.image} onChange={e => { setForm(prev => ({ ...prev, image: e.target.value })); setImagePreview(e.target.value); }}
                    placeholder="https://example.com/image.jpg"
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
                  {imagePreview && (
                    <div className="relative">
                      <img src={imagePreview} alt="Preview" className="w-full h-32 object-cover rounded-xl" />
                      <button onClick={() => { setForm(prev => ({ ...prev, image: '' })); setImagePreview(''); }}
                        className="absolute top-2 right-2 p-1 bg-red-500 text-white rounded-full"><X size={14} /></button>
                    </div>
                  )}
                </div>
              </div>

              {/* Toggles */}
              <div className="flex gap-4">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" checked={form.active} onChange={e => setForm(prev => ({ ...prev, active: e.target.checked }))}
                    className="w-4 h-4 text-indigo-600 rounded focus:ring-indigo-500" />
                  <span className="text-sm font-medium text-gray-700">Active</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" checked={form.featured} onChange={e => setForm(prev => ({ ...prev, featured: e.target.checked }))}
                    className="w-4 h-4 text-amber-500 rounded focus:ring-amber-500" />
                  <span className="text-sm font-medium text-gray-700">Featured on Homepage</span>
                </label>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 p-5 border-t border-gray-100">
              <button onClick={() => setShowModal(false)}
                className="px-4 py-2.5 text-gray-700 font-medium text-sm hover:bg-gray-50 rounded-xl">Cancel</button>
              <button onClick={handleSave} disabled={!form.name.trim()}
                className="flex items-center gap-2 px-5 py-2.5 bg-indigo-600 text-white rounded-xl font-semibold text-sm hover:bg-indigo-700 disabled:opacity-40 disabled:cursor-not-allowed shadow-lg shadow-indigo-200">
                <Save size={16} /> {editingId ? 'Update Category' : 'Add Category'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
