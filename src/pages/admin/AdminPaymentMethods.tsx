import { useState } from 'react';
import { Plus, Edit3, Trash2, X, Eye, EyeOff, ArrowUp, ArrowDown, CreditCard, Copy, CheckCircle2 } from 'lucide-react';
import { useStore, type PaymentMethod } from '@/context/StoreContext';

const typeOptions = [
  { value: 'bank', label: 'Bank Transfer', icon: '🏦' },
  { value: 'mobile_wallet', label: 'Mobile Wallet', icon: '📱' },
  { value: 'cod', label: 'Cash on Delivery', icon: '💵' },
  { value: 'card', label: 'Credit/Debit Card', icon: '💳' },
  { value: 'other', label: 'Other', icon: '💰' },
];

const emptyMethod: Omit<PaymentMethod, 'id' | 'order'> = {
  name: '',
  type: 'bank',
  icon: '🏦',
  accountHolderName: '',
  accountNumber: '',
  ibanNumber: '',
  bankName: '',
  branchCode: '',
  instructions: '',
  active: true,
};

export function AdminPaymentMethods() {
  const { paymentMethods, addPaymentMethod, updatePaymentMethod, deletePaymentMethod, reorderPaymentMethods } = useStore();
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [form, setForm] = useState(emptyMethod);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const sorted = [...paymentMethods].sort((a, b) => a.order - b.order);

  const handleSubmit = () => {
    if (!form.name.trim()) return;
    if (editId) {
      updatePaymentMethod(editId, form);
    } else {
      addPaymentMethod({
        ...form,
        id: `pm-${Date.now()}`,
        order: paymentMethods.length + 1,
      });
    }
    resetForm();
  };

  const handleEdit = (method: PaymentMethod) => {
    setEditId(method.id);
    setForm({
      name: method.name,
      type: method.type,
      icon: method.icon,
      accountHolderName: method.accountHolderName,
      accountNumber: method.accountNumber,
      ibanNumber: method.ibanNumber,
      bankName: method.bankName,
      branchCode: method.branchCode,
      instructions: method.instructions,
      active: method.active,
    });
    setShowForm(true);
  };

  const resetForm = () => {
    setShowForm(false);
    setEditId(null);
    setForm(emptyMethod);
  };

  const handleTypeChange = (type: string) => {
    const typeOpt = typeOptions.find(t => t.value === type);
    setForm(prev => ({ ...prev, type: type as PaymentMethod['type'], icon: typeOpt?.icon || '💰' }));
  };

  const moveUp = (index: number) => {
    if (index === 0) return;
    const newArr = [...sorted];
    [newArr[index - 1], newArr[index]] = [newArr[index], newArr[index - 1]];
    reorderPaymentMethods(newArr.map((m, i) => ({ ...m, order: i + 1 })));
  };

  const moveDown = (index: number) => {
    if (index >= sorted.length - 1) return;
    const newArr = [...sorted];
    [newArr[index], newArr[index + 1]] = [newArr[index + 1], newArr[index]];
    reorderPaymentMethods(newArr.map((m, i) => ({ ...m, order: i + 1 })));
  };

  const copyToClipboard = (text: string, fieldId: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(fieldId);
    setTimeout(() => setCopiedField(null), 2000);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <CreditCard size={28} className="text-indigo-600" /> Payment Methods
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Manage payment methods with account details. Customers will see these on checkout.
          </p>
        </div>
        <button onClick={() => { resetForm(); setShowForm(true); }}
          className="flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl text-sm font-semibold hover:from-indigo-700 hover:to-purple-700 transition-all shadow-lg">
          <Plus size={18} /> Add Method
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        <div className="bg-white border border-gray-100 rounded-xl p-4 text-center">
          <p className="text-2xl font-bold text-gray-900">{paymentMethods.length}</p>
          <p className="text-xs text-gray-500">Total Methods</p>
        </div>
        <div className="bg-white border border-gray-100 rounded-xl p-4 text-center">
          <p className="text-2xl font-bold text-green-600">{paymentMethods.filter(m => m.active).length}</p>
          <p className="text-xs text-gray-500">Active</p>
        </div>
        <div className="bg-white border border-gray-100 rounded-xl p-4 text-center">
          <p className="text-2xl font-bold text-blue-600">{paymentMethods.filter(m => m.type === 'bank').length}</p>
          <p className="text-xs text-gray-500">Bank Accounts</p>
        </div>
        <div className="bg-white border border-gray-100 rounded-xl p-4 text-center">
          <p className="text-2xl font-bold text-purple-600">{paymentMethods.filter(m => m.type === 'mobile_wallet').length}</p>
          <p className="text-xs text-gray-500">Mobile Wallets</p>
        </div>
      </div>

      {/* Payment Methods List */}
      <div className="space-y-4">
        {sorted.map((method, index) => (
          <div key={method.id} className={`bg-white border rounded-2xl p-5 transition-all ${method.active ? 'border-gray-100' : 'border-gray-100 opacity-60'}`}>
            <div className="flex items-start gap-4">
              <div className="text-3xl">{method.icon}</div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="text-base font-bold text-gray-900">{method.name}</h3>
                  <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${method.active ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                    {method.active ? 'Active' : 'Hidden'}
                  </span>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-blue-50 text-blue-600 font-medium capitalize">
                    {method.type.replace('_', ' ')}
                  </span>
                </div>

                {/* Account Details */}
                {(method.type === 'bank' || method.type === 'mobile_wallet') && (
                  <div className="mt-3 bg-gray-50 rounded-xl p-4 space-y-2">
                    {method.accountHolderName && (
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-[10px] text-gray-400 uppercase tracking-wider">Account Holder</p>
                          <p className="text-sm font-semibold text-gray-800">{method.accountHolderName}</p>
                        </div>
                        <button onClick={() => copyToClipboard(method.accountHolderName, `${method.id}-holder`)}
                          className="p-1.5 hover:bg-gray-200 rounded-lg transition-colors">
                          {copiedField === `${method.id}-holder` ? <CheckCircle2 size={14} className="text-green-600" /> : <Copy size={14} className="text-gray-400" />}
                        </button>
                      </div>
                    )}
                    {method.accountNumber && (
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-[10px] text-gray-400 uppercase tracking-wider">Account Number</p>
                          <p className="text-sm font-semibold text-gray-800 font-mono">{method.accountNumber}</p>
                        </div>
                        <button onClick={() => copyToClipboard(method.accountNumber, `${method.id}-acc`)}
                          className="p-1.5 hover:bg-gray-200 rounded-lg transition-colors">
                          {copiedField === `${method.id}-acc` ? <CheckCircle2 size={14} className="text-green-600" /> : <Copy size={14} className="text-gray-400" />}
                        </button>
                      </div>
                    )}
                    {method.ibanNumber && (
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-[10px] text-gray-400 uppercase tracking-wider">IBAN Number</p>
                          <p className="text-sm font-semibold text-gray-800 font-mono">{method.ibanNumber}</p>
                        </div>
                        <button onClick={() => copyToClipboard(method.ibanNumber, `${method.id}-iban`)}
                          className="p-1.5 hover:bg-gray-200 rounded-lg transition-colors">
                          {copiedField === `${method.id}-iban` ? <CheckCircle2 size={14} className="text-green-600" /> : <Copy size={14} className="text-gray-400" />}
                        </button>
                      </div>
                    )}
                    {method.bankName && (
                      <div>
                        <p className="text-[10px] text-gray-400 uppercase tracking-wider">Bank Name</p>
                        <p className="text-sm font-medium text-gray-700">{method.bankName}</p>
                      </div>
                    )}
                    {method.branchCode && (
                      <div>
                        <p className="text-[10px] text-gray-400 uppercase tracking-wider">Branch Code</p>
                        <p className="text-sm font-medium text-gray-700">{method.branchCode}</p>
                      </div>
                    )}
                  </div>
                )}

                {method.instructions && (
                  <p className="text-xs text-gray-500 mt-2 italic">📋 {method.instructions}</p>
                )}
              </div>

              {/* Actions */}
              <div className="flex items-center gap-1">
                <button onClick={() => moveUp(index)} disabled={index === 0}
                  className="p-2 hover:bg-gray-100 rounded-lg text-gray-400 hover:text-gray-600 disabled:opacity-30">
                  <ArrowUp size={16} />
                </button>
                <button onClick={() => moveDown(index)} disabled={index >= sorted.length - 1}
                  className="p-2 hover:bg-gray-100 rounded-lg text-gray-400 hover:text-gray-600 disabled:opacity-30">
                  <ArrowDown size={16} />
                </button>
                <button onClick={() => updatePaymentMethod(method.id, { active: !method.active })}
                  className="p-2 hover:bg-gray-100 rounded-lg text-gray-400 hover:text-gray-600">
                  {method.active ? <Eye size={16} /> : <EyeOff size={16} />}
                </button>
                <button onClick={() => handleEdit(method)}
                  className="p-2 hover:bg-blue-50 rounded-lg text-gray-400 hover:text-blue-600">
                  <Edit3 size={16} />
                </button>
                <button onClick={() => setDeleteConfirm(method.id)}
                  className="p-2 hover:bg-red-50 rounded-lg text-gray-400 hover:text-red-600">
                  <Trash2 size={16} />
                </button>
              </div>
            </div>

            {/* Delete Confirm */}
            {deleteConfirm === method.id && (
              <div className="mt-3 p-3 bg-red-50 rounded-xl flex items-center justify-between">
                <p className="text-sm text-red-700">Delete "{method.name}"?</p>
                <div className="flex gap-2">
                  <button onClick={() => setDeleteConfirm(null)} className="px-3 py-1 text-xs bg-white border rounded-lg">Cancel</button>
                  <button onClick={() => { deletePaymentMethod(method.id); setDeleteConfirm(null); }}
                    className="px-3 py-1 text-xs bg-red-600 text-white rounded-lg">Delete</button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {paymentMethods.length === 0 && (
        <div className="text-center py-16 bg-white border border-gray-100 rounded-2xl">
          <CreditCard size={48} className="mx-auto text-gray-300 mb-4" />
          <h3 className="text-lg font-semibold text-gray-600">No payment methods</h3>
          <p className="text-sm text-gray-400 mt-1">Add your first payment method to start accepting payments</p>
          <button onClick={() => { resetForm(); setShowForm(true); }}
            className="mt-4 px-6 py-2.5 bg-indigo-600 text-white rounded-xl text-sm font-semibold">
            <Plus size={16} className="inline mr-1" /> Add Payment Method
          </button>
        </div>
      )}

      {/* Add/Edit Modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={resetForm} />
          <div className="relative bg-white rounded-2xl shadow-xl max-w-xl w-full max-h-[90vh] overflow-y-auto p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-bold flex items-center gap-2">
                <CreditCard size={20} className="text-indigo-600" />
                {editId ? 'Edit Payment Method' : 'Add Payment Method'}
              </h2>
              <button onClick={resetForm} className="p-2 hover:bg-gray-100 rounded-lg"><X size={20} /></button>
            </div>

            <div className="space-y-4">
              {/* Type Selection */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Method Type</label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {typeOptions.map(t => (
                    <button key={t.value} type="button"
                      onClick={() => handleTypeChange(t.value)}
                      className={`p-3 rounded-xl border-2 text-center transition-all ${form.type === t.value ? 'border-indigo-600 bg-indigo-50' : 'border-gray-100 hover:border-gray-200'}`}>
                      <span className="text-xl block">{t.icon}</span>
                      <span className="text-xs font-medium">{t.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Method Name */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Method Name *</label>
                <input type="text" value={form.name} onChange={e => setForm(prev => ({ ...prev, name: e.target.value }))}
                  placeholder="e.g. HBL Bank Transfer, JazzCash"
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
              </div>

              {/* Custom Icon */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Icon (Emoji)</label>
                <input type="text" value={form.icon} onChange={e => setForm(prev => ({ ...prev, icon: e.target.value }))}
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
              </div>

              {/* Bank/Wallet Details */}
              {(form.type === 'bank' || form.type === 'mobile_wallet') && (
                <>
                  <div className="border-t border-gray-100 pt-4">
                    <h3 className="text-sm font-bold text-gray-800 mb-3 flex items-center gap-2">
                      {form.type === 'bank' ? '🏦' : '📱'} Account Details
                    </h3>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Account Holder Name</label>
                    <input type="text" value={form.accountHolderName} onChange={e => setForm(prev => ({ ...prev, accountHolderName: e.target.value }))}
                      placeholder="e.g. ShopVista Pvt Ltd"
                      className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Account Number</label>
                    <input type="text" value={form.accountNumber} onChange={e => setForm(prev => ({ ...prev, accountNumber: e.target.value }))}
                      placeholder="e.g. 1234-5678-9012-3456"
                      className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 font-mono" />
                  </div>

                  {form.type === 'bank' && (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">IBAN Number</label>
                      <input type="text" value={form.ibanNumber} onChange={e => setForm(prev => ({ ...prev, ibanNumber: e.target.value }))}
                        placeholder="e.g. PK36HABB0012345678901234"
                        className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 font-mono" />
                    </div>
                  )}

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        {form.type === 'bank' ? 'Bank Name' : 'Wallet Provider'}
                      </label>
                      <input type="text" value={form.bankName} onChange={e => setForm(prev => ({ ...prev, bankName: e.target.value }))}
                        placeholder={form.type === 'bank' ? 'e.g. HBL' : 'e.g. JazzCash'}
                        className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
                    </div>
                    {form.type === 'bank' && (
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Branch Code</label>
                        <input type="text" value={form.branchCode} onChange={e => setForm(prev => ({ ...prev, branchCode: e.target.value }))}
                          placeholder="e.g. 0154"
                          className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
                      </div>
                    )}
                  </div>
                </>
              )}

              {/* Instructions */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Instructions for Customer</label>
                <textarea value={form.instructions} onChange={e => setForm(prev => ({ ...prev, instructions: e.target.value }))}
                  rows={3} placeholder="Enter instructions for customers..."
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none" />
              </div>

              {/* Active Toggle */}
              <label className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl cursor-pointer">
                <input type="checkbox" checked={form.active} onChange={e => setForm(prev => ({ ...prev, active: e.target.checked }))}
                  className="w-4 h-4 text-indigo-600 rounded" />
                <div>
                  <span className="text-sm font-medium">Active</span>
                  <p className="text-xs text-gray-500">Show this payment method to customers</p>
                </div>
              </label>

              {/* Preview */}
              {form.name && (
                <div className="border-t border-gray-100 pt-4">
                  <p className="text-xs font-medium text-gray-500 mb-2">Customer Preview:</p>
                  <div className="border-2 border-indigo-600 bg-indigo-50 rounded-xl p-4">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{form.icon}</span>
                      <div>
                        <p className="font-semibold text-sm">{form.name}</p>
                        {form.instructions && <p className="text-xs text-gray-500">{form.instructions}</p>}
                      </div>
                    </div>
                    {(form.type === 'bank' || form.type === 'mobile_wallet') && form.accountNumber && (
                      <div className="mt-3 bg-white rounded-lg p-3 space-y-1.5">
                        {form.accountHolderName && <p className="text-xs"><span className="text-gray-400">Account:</span> <span className="font-semibold">{form.accountHolderName}</span></p>}
                        {form.accountNumber && <p className="text-xs"><span className="text-gray-400">Number:</span> <span className="font-mono font-semibold">{form.accountNumber}</span></p>}
                        {form.ibanNumber && <p className="text-xs"><span className="text-gray-400">IBAN:</span> <span className="font-mono font-semibold">{form.ibanNumber}</span></p>}
                      </div>
                    )}
                  </div>
                </div>
              )}

              <div className="flex gap-3 pt-2">
                <button onClick={resetForm} className="px-6 py-2.5 border border-gray-200 rounded-xl text-sm font-medium hover:bg-gray-50">Cancel</button>
                <button onClick={handleSubmit} disabled={!form.name.trim()}
                  className="flex-1 py-2.5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl text-sm font-bold hover:from-indigo-700 hover:to-purple-700 disabled:opacity-50 transition-all shadow-lg">
                  {editId ? 'Update Method' : 'Add Method'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
