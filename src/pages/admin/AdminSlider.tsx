import { useState, useRef } from 'react';
import { Plus, Edit, Trash2, X, ImagePlus, Eye, EyeOff, GripVertical, ChevronUp, ChevronDown, Image } from 'lucide-react';
import { useStore, type SliderImage } from '@/context/StoreContext';

const gradientOptions = [
  { label: 'Purple/Indigo', value: 'from-purple-900/80 to-indigo-900/80' },
  { label: 'Emerald/Teal', value: 'from-emerald-900/80 to-teal-900/80' },
  { label: 'Rose/Pink', value: 'from-rose-900/80 to-pink-900/80' },
  { label: 'Amber/Orange', value: 'from-amber-900/80 to-orange-900/80' },
  { label: 'Blue/Cyan', value: 'from-blue-900/80 to-cyan-900/80' },
  { label: 'Gray/Slate', value: 'from-gray-900/80 to-slate-900/80' },
  { label: 'Red/Rose', value: 'from-red-900/80 to-rose-900/80' },
  { label: 'Violet/Purple', value: 'from-violet-900/80 to-purple-900/80' },
];

export function AdminSlider() {
  const { sliderImages, addSliderImage, updateSliderImage, deleteSliderImage, reorderSliderImages } = useStore();
  const [showModal, setShowModal] = useState(false);
  const [editingSlide, setEditingSlide] = useState<SliderImage | null>(null);
  const [previewSlide, setPreviewSlide] = useState<SliderImage | null>(null);

  // Form state
  const [formTitle, setFormTitle] = useState('');
  const [formSubtitle, setFormSubtitle] = useState('');
  const [formCta, setFormCta] = useState('Shop Now');
  const [formImage, setFormImage] = useState('');
  const [formGradient, setFormGradient] = useState(gradientOptions[0].value);
  const [formActive, setFormActive] = useState(true);
  const [previewImage, setPreviewImage] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const openAddModal = () => {
    setEditingSlide(null);
    setFormTitle(''); setFormSubtitle(''); setFormCta('Shop Now');
    setFormImage(''); setFormGradient(gradientOptions[0].value);
    setFormActive(true); setPreviewImage('');
    setShowModal(true);
  };

  const openEditModal = (slide: SliderImage) => {
    setEditingSlide(slide);
    setFormTitle(slide.title);
    setFormSubtitle(slide.subtitle);
    setFormCta(slide.cta);
    setFormImage(slide.image);
    setFormGradient(slide.gradient);
    setFormActive(slide.active);
    setPreviewImage(slide.image);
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
    if (!formTitle.trim() || !formImage.trim()) return;
    if (editingSlide) {
      updateSliderImage(editingSlide.id, {
        title: formTitle,
        subtitle: formSubtitle,
        cta: formCta,
        image: formImage,
        gradient: formGradient,
        active: formActive,
      });
    } else {
      addSliderImage({
        id: Date.now(),
        title: formTitle,
        subtitle: formSubtitle,
        cta: formCta,
        image: formImage,
        gradient: formGradient,
        active: formActive,
      });
    }
    setShowModal(false);
  };

  const handleDelete = (id: number) => {
    if (confirm('Are you sure? This slider image will be removed from the store immediately.')) {
      deleteSliderImage(id);
    }
  };

  const handleToggleActive = (id: number, currentActive: boolean) => {
    updateSliderImage(id, { active: !currentActive });
  };

  const moveSlide = (index: number, direction: 'up' | 'down') => {
    const newImages = [...sliderImages];
    const swapIndex = direction === 'up' ? index - 1 : index + 1;
    if (swapIndex < 0 || swapIndex >= newImages.length) return;
    [newImages[index], newImages[swapIndex]] = [newImages[swapIndex], newImages[index]];
    reorderSliderImages(newImages);
  };

  const activeCount = sliderImages.filter(s => s.active).length;

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 sm:mb-8 gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-gray-900">Slider Manager</h1>
          <p className="text-sm text-gray-500 mt-1">
            {sliderImages.length} total slides • {activeCount} active • Changes reflect on store homepage instantly
          </p>
        </div>
        <button onClick={openAddModal} className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl text-sm font-bold hover:from-indigo-700 hover:to-purple-700 transition-all shadow-lg">
          <Plus size={18} /> Add Slide
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-3 gap-3 sm:gap-4 mb-6">
        <div className="bg-white rounded-2xl border border-gray-100 p-4 text-center">
          <Image size={20} className="mx-auto text-indigo-600 mb-2" />
          <p className="text-xl font-bold text-gray-900">{sliderImages.length}</p>
          <p className="text-xs text-gray-500">Total Slides</p>
        </div>
        <div className="bg-white rounded-2xl border border-gray-100 p-4 text-center">
          <Eye size={20} className="mx-auto text-green-600 mb-2" />
          <p className="text-xl font-bold text-gray-900">{activeCount}</p>
          <p className="text-xs text-gray-500">Active</p>
        </div>
        <div className="bg-white rounded-2xl border border-gray-100 p-4 text-center">
          <EyeOff size={20} className="mx-auto text-gray-400 mb-2" />
          <p className="text-xl font-bold text-gray-900">{sliderImages.length - activeCount}</p>
          <p className="text-xs text-gray-500">Hidden</p>
        </div>
      </div>

      {/* Slides List */}
      {sliderImages.length === 0 ? (
        <div className="bg-white rounded-2xl border border-gray-100 p-12 text-center">
          <Image size={48} className="mx-auto text-gray-200 mb-4" />
          <p className="text-lg font-semibold text-gray-500">No slider images yet</p>
          <p className="text-sm text-gray-400 mt-1">Add your first slider image to show on the store homepage</p>
          <button onClick={openAddModal} className="mt-4 px-6 py-2.5 bg-indigo-600 text-white rounded-xl text-sm font-bold hover:bg-indigo-700">
            <Plus size={16} className="inline mr-1" /> Add First Slide
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {sliderImages.map((slide, index) => (
            <div key={slide.id}
              className={`bg-white rounded-2xl border overflow-hidden transition-all hover:shadow-lg ${slide.active ? 'border-gray-100' : 'border-gray-100 opacity-60'}`}>
              <div className="flex flex-col sm:flex-row">
                {/* Preview Image */}
                <div className="relative w-full sm:w-72 h-40 sm:h-auto flex-shrink-0 cursor-pointer" onClick={() => setPreviewSlide(slide)}>
                  <img src={slide.image} alt={slide.title} className="w-full h-full object-cover" />
                  <div className={`absolute inset-0 bg-gradient-to-r ${slide.gradient}`} />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center text-white px-4">
                      <h3 className="font-extrabold text-lg leading-tight drop-shadow-md">{slide.title}</h3>
                      <p className="text-xs text-white/70 mt-1 line-clamp-1">{slide.subtitle}</p>
                    </div>
                  </div>
                  {!slide.active && (
                    <div className="absolute top-2 left-2 px-2 py-0.5 bg-red-500 text-white text-[10px] font-bold rounded-md">
                      Hidden
                    </div>
                  )}
                  <div className="absolute top-2 right-2 px-2 py-0.5 bg-black/40 text-white text-[10px] font-bold rounded-md backdrop-blur-sm">
                    #{index + 1}
                  </div>
                </div>

                {/* Details */}
                <div className="flex-1 p-4 sm:p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold text-gray-900 text-base">{slide.title}</h3>
                      <p className="text-sm text-gray-500 mt-0.5 line-clamp-2">{slide.subtitle}</p>
                      <div className="flex flex-wrap gap-2 mt-3">
                        <span className="text-[10px] font-semibold text-indigo-600 bg-indigo-50 px-2 py-1 rounded-full">
                          CTA: {slide.cta}
                        </span>
                        <span className={`text-[10px] font-semibold px-2 py-1 rounded-full ${slide.active ? 'text-green-600 bg-green-50' : 'text-red-600 bg-red-50'}`}>
                          {slide.active ? '● Active' : '○ Hidden'}
                        </span>
                        <span className="text-[10px] font-semibold text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
                          Position: {index + 1}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2 mt-4 pt-3 border-t border-gray-100">
                    {/* Reorder */}
                    <div className="flex items-center gap-0.5 mr-2">
                      <GripVertical size={14} className="text-gray-300" />
                      <button onClick={() => moveSlide(index, 'up')} disabled={index === 0}
                        className="p-1.5 hover:bg-gray-100 rounded-lg text-gray-400 hover:text-gray-600 disabled:opacity-30 disabled:cursor-not-allowed">
                        <ChevronUp size={14} />
                      </button>
                      <button onClick={() => moveSlide(index, 'down')} disabled={index === sliderImages.length - 1}
                        className="p-1.5 hover:bg-gray-100 rounded-lg text-gray-400 hover:text-gray-600 disabled:opacity-30 disabled:cursor-not-allowed">
                        <ChevronDown size={14} />
                      </button>
                    </div>

                    <button onClick={() => handleToggleActive(slide.id, slide.active)}
                      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${slide.active ? 'bg-amber-50 text-amber-700 hover:bg-amber-100' : 'bg-green-50 text-green-700 hover:bg-green-100'}`}>
                      {slide.active ? <><EyeOff size={12} /> Hide</> : <><Eye size={12} /> Show</>}
                    </button>
                    <button onClick={() => openEditModal(slide)}
                      className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-50 text-blue-700 rounded-lg text-xs font-medium hover:bg-blue-100 transition-colors">
                      <Edit size={12} /> Edit
                    </button>
                    <button onClick={() => setPreviewSlide(slide)}
                      className="flex items-center gap-1.5 px-3 py-1.5 bg-gray-50 text-gray-700 rounded-lg text-xs font-medium hover:bg-gray-100 transition-colors">
                      <Eye size={12} /> Preview
                    </button>
                    <button onClick={() => handleDelete(slide.id)}
                      className="flex items-center gap-1.5 px-3 py-1.5 bg-red-50 text-red-600 rounded-lg text-xs font-medium hover:bg-red-100 transition-colors ml-auto">
                      <Trash2 size={12} /> Delete
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add/Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setShowModal(false)} />
          <div className="relative bg-white rounded-2xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-5 sm:p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-bold">{editingSlide ? 'Edit Slide' : 'Add New Slide'}</h2>
              <button onClick={() => setShowModal(false)} className="p-2 hover:bg-gray-100 rounded-lg"><X size={20} /></button>
            </div>
            <div className="space-y-5">
              {/* Image Upload */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Slide Image *</label>
                {previewImage && (
                  <div className="relative mb-3 rounded-xl overflow-hidden h-48">
                    <img src={previewImage} alt="Preview" className="w-full h-full object-cover" />
                    <div className={`absolute inset-0 bg-gradient-to-r ${formGradient}`} />
                    <div className="absolute inset-0 flex items-center px-8">
                      <div className="text-white">
                        <h3 className="text-2xl font-extrabold drop-shadow-lg">{formTitle || 'Slide Title'}</h3>
                        <p className="text-white/70 mt-1 text-sm">{formSubtitle || 'Subtitle text goes here'}</p>
                        <span className="inline-block mt-3 px-4 py-1.5 bg-white text-gray-900 rounded-lg text-xs font-bold">
                          {formCta || 'Shop Now'}
                        </span>
                      </div>
                    </div>
                  </div>
                )}
                <div className="flex gap-3">
                  <button onClick={() => fileInputRef.current?.click()}
                    className="flex items-center gap-2 px-4 py-2.5 border-2 border-dashed border-gray-300 rounded-xl text-sm text-gray-600 hover:border-indigo-400 hover:text-indigo-600 transition-colors flex-1 justify-center">
                    <ImagePlus size={18} /> Upload Image
                  </button>
                  <input ref={fileInputRef} type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                </div>
                <input type="text" value={formImage} onChange={e => { setFormImage(e.target.value); setPreviewImage(e.target.value); }}
                  placeholder="Or paste image URL: https://images.unsplash.com/..."
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 mt-2" />
              </div>

              {/* Title */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Slide Title *</label>
                <input type="text" value={formTitle} onChange={e => setFormTitle(e.target.value)}
                  placeholder="e.g., Mega Summer Sale" className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
              </div>

              {/* Subtitle */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Subtitle</label>
                <input type="text" value={formSubtitle} onChange={e => setFormSubtitle(e.target.value)}
                  placeholder="e.g., Up to 70% Off on All Items" className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
              </div>

              {/* CTA & Gradient */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Button Text</label>
                  <input type="text" value={formCta} onChange={e => setFormCta(e.target.value)}
                    placeholder="Shop Now" className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Overlay Color</label>
                  <select value={formGradient} onChange={e => setFormGradient(e.target.value)}
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white">
                    {gradientOptions.map(g => (
                      <option key={g.value} value={g.value}>{g.label}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Gradient Preview */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Overlay Preview</label>
                <div className="grid grid-cols-4 gap-2">
                  {gradientOptions.map(g => (
                    <button key={g.value} onClick={() => setFormGradient(g.value)}
                      className={`h-12 rounded-xl bg-gradient-to-r ${g.value} border-2 transition-all ${formGradient === g.value ? 'border-white ring-2 ring-indigo-500 scale-105' : 'border-transparent hover:scale-105'}`}>
                      <span className="text-white text-[10px] font-bold drop-shadow-md">{g.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Active Toggle */}
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                <div>
                  <p className="text-sm font-medium text-gray-900">Active on Store</p>
                  <p className="text-xs text-gray-500">Show this slide on the homepage slider</p>
                </div>
                <button onClick={() => setFormActive(!formActive)}
                  className={`relative w-12 h-6 rounded-full transition-colors ${formActive ? 'bg-green-500' : 'bg-gray-300'}`}>
                  <span className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${formActive ? 'left-6' : 'left-0.5'}`} />
                </button>
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <button onClick={() => setShowModal(false)} className="flex-1 py-2.5 border border-gray-200 rounded-xl text-sm font-medium hover:bg-gray-50">Cancel</button>
              <button onClick={handleSave}
                disabled={!formTitle.trim() || !formImage.trim()}
                className="flex-1 py-2.5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl text-sm font-bold hover:from-indigo-700 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all">
                {editingSlide ? 'Update Slide' : 'Add Slide'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Full Preview Modal */}
      {previewSlide && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={() => setPreviewSlide(null)} />
          <div className="relative max-w-4xl w-full">
            <button onClick={() => setPreviewSlide(null)}
              className="absolute -top-10 right-0 text-white hover:text-gray-300 transition-colors">
              <X size={24} />
            </button>
            <div className="relative rounded-2xl overflow-hidden h-[300px] sm:h-[400px] md:h-[480px] shadow-2xl">
              <img src={previewSlide.image} alt={previewSlide.title} className="w-full h-full object-cover" />
              <div className={`absolute inset-0 bg-gradient-to-r ${previewSlide.gradient}`} />
              <div className="absolute inset-0 flex items-center">
                <div className="max-w-xl mx-auto px-8 sm:px-12">
                  <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white leading-tight drop-shadow-lg">
                    {previewSlide.title}
                  </h1>
                  <p className="mt-3 text-base sm:text-lg text-white/80">{previewSlide.subtitle}</p>
                  <span className="inline-flex items-center gap-2 mt-5 px-6 py-3 bg-white text-gray-900 rounded-xl font-bold text-sm shadow-xl">
                    {previewSlide.cta}
                  </span>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-center gap-3 mt-4">
              <span className={`px-3 py-1 rounded-full text-xs font-bold ${previewSlide.active ? 'bg-green-500 text-white' : 'bg-red-500 text-white'}`}>
                {previewSlide.active ? '● Active on Store' : '○ Hidden from Store'}
              </span>
              <button onClick={() => { openEditModal(previewSlide); setPreviewSlide(null); }}
                className="px-3 py-1 bg-white text-gray-900 rounded-full text-xs font-bold hover:bg-gray-100">
                Edit This Slide
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
