import { useState } from 'react';
import { Plus, Tag, Percent, Calendar, Copy, Trash2, X, Banknote } from 'lucide-react';
import { useStore } from '@/context/StoreContext';

export function AdminDiscounts() {
  const { discounts, addDiscount, updateDiscount, deleteDiscount, fmtPrice } = useStore();
  const [showModal, setShowModal] = useState(false);
  const [copiedCode, setCopiedCode] = useState('');

  // Form state
  const [formCode, setFormCode] = useState('');
  const [formType, setFormType] = useState<'percentage' | 'fixed'>('percentage');
  const [formValue, setFormValue] = useState('');
  const [formMinOrder, setFormMinOrder] = useState('');
  const [formLimit, setFormLimit] = useState('');
  const [formExpires, setFormExpires] = useState('');

  const copyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(''), 2000);
  };

  const handleCreate = () => {
    if (!formCode.trim() || !formValue) return;
    addDiscount({
      id: `disc-${Date.now()}`,
      code: formCode.toUpperCase(),
      type: formType,
      value: Number(formValue),
      minOrder: Number(formMinOrder) || 0,
      usageLimit: Number(formLimit) || 999,
      used: 0,
      expiresAt: formExpires || '2025-12-31',
      active: true,
    });
    setShowModal(false);
    setFormCode(''); setFormValue(''); setFormMinOrder(''); setFormLimit(''); setFormExpires('');
  };

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Discount Codes</h1>
          <p className="text-sm text-gray-500 mt-1">{discounts.length} discount codes • Active codes work in cart</p>
        </div>
        <button onClick={() => setShowModal(true)} className="flex items-center gap-2 px-5 py-2.5 bg-indigo-600 text-white rounded-xl text-sm font-semibold hover:bg-indigo-700 transition-colors">
          <Plus size={18} /> Create Discount
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-2xl border border-gray-100 p-4 text-center">
          <Tag size={20} className="mx-auto text-indigo-600 mb-2" />
          <p className="text-xl font-bold">{discounts.length}</p>
          <p className="text-xs text-gray-500">Total Codes</p>
        </div>
        <div className="bg-white rounded-2xl border border-gray-100 p-4 text-center">
          <Percent size={20} className="mx-auto text-green-600 mb-2" />
          <p className="text-xl font-bold">{discounts.filter(d => d.active).length}</p>
          <p className="text-xs text-gray-500">Active</p>
        </div>
        <div className="bg-white rounded-2xl border border-gray-100 p-4 text-center">
          <Banknote size={20} className="mx-auto text-amber-600 mb-2" />
          <p className="text-xl font-bold">{discounts.reduce((s, d) => s + d.used, 0)}</p>
          <p className="text-xs text-gray-500">Total Uses</p>
        </div>
        <div className="bg-white rounded-2xl border border-gray-100 p-4 text-center">
          <Calendar size={20} className="mx-auto text-purple-600 mb-2" />
          <p className="text-xl font-bold">{discounts.filter(d => new Date(d.expiresAt) > new Date()).length}</p>
          <p className="text-xs text-gray-500">Not Expired</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {discounts.map(d => (
          <div key={d.id} className={`bg-white rounded-2xl border p-5 ${d.active ? 'border-gray-100' : 'border-gray-100 opacity-60'}`}>
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${d.type === 'percentage' ? 'bg-indigo-50 text-indigo-600' : 'bg-green-50 text-green-600'}`}>
                  {d.type === 'percentage' ? <Percent size={20} /> : <Banknote size={20} />}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-bold text-gray-900">{d.code}</span>
                    <button onClick={() => copyCode(d.code)} className="text-gray-400 hover:text-gray-600">
                      <Copy size={14} />
                    </button>
                    {copiedCode === d.code && <span className="text-xs text-green-600">Copied!</span>}
                  </div>
                  <p className="text-sm text-gray-500">
                    {d.type === 'percentage' ? `${d.value}% off` : `${fmtPrice(d.value)} off`}
                    {d.minOrder > 0 && ` • Min order ${fmtPrice(d.minOrder)}`}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button onClick={() => updateDiscount(d.id, { active: !d.active })}
                  className={`relative w-10 h-5 rounded-full transition-colors ${d.active ? 'bg-green-500' : 'bg-gray-300'}`}>
                  <span className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform ${d.active ? 'left-5' : 'left-0.5'}`} />
                </button>
                <button onClick={() => deleteDiscount(d.id)} className="p-1.5 hover:bg-red-50 rounded-lg text-gray-400 hover:text-red-500">
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-4">
                <span className="text-gray-500">Used: <span className="font-medium text-gray-700">{d.used}/{d.usageLimit}</span></span>
                <span className="text-gray-500">Expires: <span className="font-medium text-gray-700">{d.expiresAt}</span></span>
              </div>
            </div>
            <div className="mt-3">
              <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                <div className="h-full bg-indigo-500 rounded-full transition-all" style={{ width: `${Math.min((d.used / d.usageLimit) * 100, 100)}%` }} />
              </div>
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setShowModal(false)} />
          <div className="relative bg-white rounded-2xl shadow-xl max-w-md w-full p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold">Create Discount Code</h2>
              <button onClick={() => setShowModal(false)} className="p-2 hover:bg-gray-100 rounded-lg"><X size={20} /></button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Discount Code *</label>
                <input type="text" value={formCode} onChange={e => setFormCode(e.target.value)} placeholder="e.g., SAVE20" className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 font-mono uppercase" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Type</label>
                  <select value={formType} onChange={e => setFormType(e.target.value as 'percentage' | 'fixed')} className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white">
                    <option value="percentage">Percentage</option>
                    <option value="fixed">Fixed Amount (PKR)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Value *</label>
                  <input type="number" value={formValue} onChange={e => setFormValue(e.target.value)} placeholder={formType === 'percentage' ? '10' : '500'} className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Min. Order (PKR)</label>
                  <input type="number" value={formMinOrder} onChange={e => setFormMinOrder(e.target.value)} placeholder="0" className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Usage Limit</label>
                  <input type="number" value={formLimit} onChange={e => setFormLimit(e.target.value)} placeholder="500" className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Expires At</label>
                <input type="date" value={formExpires} onChange={e => setFormExpires(e.target.value)} className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <button onClick={() => setShowModal(false)} className="flex-1 py-2.5 border border-gray-200 rounded-xl text-sm font-medium hover:bg-gray-50">Cancel</button>
              <button onClick={handleCreate} className="flex-1 py-2.5 bg-indigo-600 text-white rounded-xl text-sm font-semibold hover:bg-indigo-700">Create Discount</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
