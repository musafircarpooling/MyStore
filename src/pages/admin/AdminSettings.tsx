import { useState, useRef } from 'react';
import { Store, CreditCard, Bell, Shield, Palette, Save, Check, ImagePlus, X, Upload } from 'lucide-react';
import { useStore } from '@/context/StoreContext';

export function AdminSettings() {
  const { settings, updateSettings } = useStore();
  const [activeTab, setActiveTab] = useState('general');
  const [saved, setSaved] = useState(false);
  const logoInputRef = useRef<HTMLInputElement>(null);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        updateSettings({ logoUrl: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const tabs = [
    { id: 'general', label: 'General', icon: Store },
    { id: 'payments', label: 'Payments', icon: CreditCard },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'security', label: 'Security', icon: Shield },
    { id: 'appearance', label: 'Appearance', icon: Palette },
  ];

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Settings</h1>
          <p className="text-sm text-gray-500 mt-1">Changes apply to the store instantly</p>
        </div>
        <button onClick={handleSave} className="flex items-center gap-2 px-5 py-2.5 bg-indigo-600 text-white rounded-xl text-sm font-semibold hover:bg-indigo-700 transition-colors">
          {saved ? <><Check size={18} /> Saved!</> : <><Save size={18} /> Save Changes</>}
        </button>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        <nav className="lg:w-56 flex lg:flex-col gap-1 overflow-x-auto">
          {tabs.map(tab => (
            <button key={tab.id} onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition-colors ${activeTab === tab.id ? 'bg-indigo-50 text-indigo-700' : 'text-gray-600 hover:bg-gray-50'}`}>
              <tab.icon size={18} /> {tab.label}
            </button>
          ))}
        </nav>

        <div className="flex-1 bg-white rounded-2xl border border-gray-100 p-6">
          {activeTab === 'general' && (
            <div className="space-y-6">
              <h2 className="text-lg font-semibold">General Settings</h2>

              {/* Logo Upload */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Store Logo</label>
                <div className="flex items-center gap-4">
                  <div className="w-20 h-20 rounded-2xl border-2 border-gray-200 flex items-center justify-center overflow-hidden bg-gray-50">
                    {settings.logoUrl ? (
                      <img src={settings.logoUrl} alt="Logo" className="w-full h-full object-cover" />
                    ) : (
                      <Store size={32} className="text-gray-300" />
                    )}
                  </div>
                  <div className="flex-1">
                    <div className="flex gap-2">
                      <button onClick={() => logoInputRef.current?.click()}
                        className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-xl text-sm font-medium hover:bg-indigo-700 transition-colors">
                        <Upload size={16} /> Upload Logo
                      </button>
                      {settings.logoUrl && (
                        <button onClick={() => updateSettings({ logoUrl: '' })}
                          className="flex items-center gap-2 px-4 py-2 border border-red-200 text-red-600 rounded-xl text-sm font-medium hover:bg-red-50">
                          <X size={16} /> Remove
                        </button>
                      )}
                    </div>
                    <input ref={logoInputRef} type="file" accept="image/*" onChange={handleLogoUpload} className="hidden" />
                    <p className="text-xs text-gray-400 mt-1">PNG, JPG, SVG • Max 2MB • Shows in navbar, footer & admin</p>
                  </div>
                </div>
                <div className="mt-2">
                  <label className="block text-xs text-gray-500 mb-1">Or paste logo URL</label>
                  <input type="text" value={settings.logoUrl} onChange={e => updateSettings({ logoUrl: e.target.value })}
                    placeholder="https://example.com/logo.png" className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Store Name</label>
                  <input type="text" value={settings.storeName} onChange={e => updateSettings({ storeName: e.target.value })} className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Store Email</label>
                  <input type="email" value={settings.storeEmail} onChange={e => updateSettings({ storeEmail: e.target.value })} className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                  <input type="tel" value={settings.storePhone} onChange={e => updateSettings({ storePhone: e.target.value })} className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Currency Symbol</label>
                  <input type="text" value={settings.currencySymbol} onChange={e => updateSettings({ currencySymbol: e.target.value })} className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Store Description</label>
                <textarea rows={3} value={settings.storeDescription} onChange={e => updateSettings({ storeDescription: e.target.value })} className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
                <input type="text" value={settings.storeAddress} onChange={e => updateSettings({ storeAddress: e.target.value })} className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Announcement Bar Text</label>
                <input type="text" value={settings.announcementBar} onChange={e => updateSettings({ announcementBar: e.target.value })} className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Free Shipping Min (PKR)</label>
                  <input type="number" value={settings.freeShippingMin} onChange={e => updateSettings({ freeShippingMin: Number(e.target.value) })} className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Shipping Fee (PKR)</label>
                  <input type="number" value={settings.shippingFee} onChange={e => updateSettings({ shippingFee: Number(e.target.value) })} className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
                </div>
              </div>
            </div>
          )}

          {activeTab === 'payments' && (
            <div className="space-y-6">
              <h2 className="text-lg font-semibold">Payment Settings</h2>
              <p className="text-sm text-gray-500">Toggle payment methods. Changes reflect in checkout immediately.</p>
              <div className="space-y-4">
                {[
                  { key: 'enableCOD' as const, name: 'Cash on Delivery (COD)', desc: 'Pay when you receive your order' },
                  { key: 'enableJazzCash' as const, name: 'JazzCash', desc: 'JazzCash mobile wallet' },
                  { key: 'enableEasyPaisa' as const, name: 'EasyPaisa', desc: 'EasyPaisa mobile wallet' },
                  { key: 'enableCard' as const, name: 'Credit/Debit Card', desc: 'Visa, Mastercard accepted' },
                  { key: 'enableBankTransfer' as const, name: 'Bank Transfer', desc: 'Direct bank transfer' },
                ].map(p => (
                  <div key={p.key} className="flex items-center justify-between p-4 border border-gray-200 rounded-xl">
                    <div>
                      <p className="text-sm font-medium text-gray-900">{p.name}</p>
                      <p className="text-xs text-gray-500">{p.desc}</p>
                    </div>
                    <button onClick={() => updateSettings({ [p.key]: !settings[p.key] })}
                      className={`relative w-10 h-5 rounded-full transition-colors ${settings[p.key] ? 'bg-green-500' : 'bg-gray-300'}`}>
                      <span className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform ${settings[p.key] ? 'left-5' : 'left-0.5'}`} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'notifications' && (
            <div className="space-y-6">
              <h2 className="text-lg font-semibold">Notification Settings</h2>
              <div className="space-y-4">
                {[
                  { key: 'notifyNewOrder' as const, label: 'New order notifications', desc: 'Email when a new order is placed' },
                  { key: 'notifyLowStock' as const, label: 'Low stock alerts', desc: `Alert when product stock below ${settings.lowStockThreshold}` },
                  { key: 'notifyNewCustomer' as const, label: 'Customer sign-ups', desc: 'Notify on new customer registration' },
                  { key: 'notifyReview' as const, label: 'Review notifications', desc: 'Alert when a new review is posted' },
                  { key: 'notifyAbandonedCart' as const, label: 'Abandoned cart', desc: 'Send reminders for abandoned carts' },
                  { key: 'notifyWeeklyReport' as const, label: 'Weekly reports', desc: 'Weekly sales & analytics summary' },
                ].map(n => (
                  <div key={n.key} className="flex items-center justify-between p-4 border border-gray-200 rounded-xl">
                    <div>
                      <p className="text-sm font-medium text-gray-900">{n.label}</p>
                      <p className="text-xs text-gray-500">{n.desc}</p>
                    </div>
                    <button onClick={() => updateSettings({ [n.key]: !settings[n.key] })}
                      className={`relative w-10 h-5 rounded-full transition-colors ${settings[n.key] ? 'bg-green-500' : 'bg-gray-300'}`}>
                      <span className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform ${settings[n.key] ? 'left-5' : 'left-0.5'}`} />
                    </button>
                  </div>
                ))}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Low Stock Threshold</label>
                <input type="number" value={settings.lowStockThreshold} onChange={e => updateSettings({ lowStockThreshold: Number(e.target.value) })} className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 max-w-xs" />
              </div>
            </div>
          )}

          {activeTab === 'security' && (
            <div className="space-y-6">
              <h2 className="text-lg font-semibold">Security Settings</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Current Password</label>
                  <input type="password" className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">New Password</label>
                  <input type="password" className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Confirm New Password</label>
                  <input type="password" className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
                </div>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-gray-900 mb-3">Two-Factor Authentication</h3>
                <div className="flex items-center justify-between p-4 border border-gray-200 rounded-xl">
                  <div>
                    <p className="text-sm font-medium">Enable 2FA</p>
                    <p className="text-xs text-gray-500">Add extra security to your account</p>
                  </div>
                  <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700">Enable</button>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'appearance' && (
            <div className="space-y-6">
              <h2 className="text-lg font-semibold">Appearance Settings</h2>
              <p className="text-sm text-gray-500">Changes apply to the store instantly.</p>

              <div>
                <h3 className="text-sm font-semibold text-gray-900 mb-3">Brand Color</h3>
                <div className="flex gap-3 flex-wrap">
                  {['#6366f1', '#ec4899', '#14b8a6', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4', '#10b981', '#f97316', '#64748b'].map(c => (
                    <button key={c} onClick={() => updateSettings({ brandColor: c })}
                      className={`w-10 h-10 rounded-xl border-2 shadow-md transition-all ${settings.brandColor === c ? 'ring-2 ring-offset-2 ring-gray-400 scale-110' : 'border-white hover:scale-105'}`}
                      style={{ backgroundColor: c }} />
                  ))}
                </div>
                <div className="flex items-center gap-2 mt-3">
                  <label className="text-sm text-gray-500">Custom:</label>
                  <input type="color" value={settings.brandColor} onChange={e => updateSettings({ brandColor: e.target.value })}
                    className="w-8 h-8 rounded-lg border border-gray-200 cursor-pointer" />
                  <span className="text-sm font-mono text-gray-500">{settings.brandColor}</span>
                </div>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-gray-900 mb-3">Logo</h3>
                <div className="border-2 border-dashed border-gray-200 rounded-xl p-8 text-center">
                  {settings.logoUrl ? (
                    <div className="flex flex-col items-center">
                      <img src={settings.logoUrl} alt="Logo" className="w-24 h-24 rounded-2xl object-cover mb-3 shadow-lg" />
                      <p className="text-sm text-green-600 font-medium">✓ Logo uploaded</p>
                      <button onClick={() => updateSettings({ logoUrl: '' })} className="text-xs text-red-500 mt-1 hover:underline">Remove logo</button>
                    </div>
                  ) : (
                    <>
                      <ImagePlus size={32} className="mx-auto text-gray-400 mb-2" />
                      <p className="text-sm text-gray-500">Go to General tab to upload logo</p>
                      <p className="text-xs text-gray-400 mt-1">SVG, PNG, or JPG (max 2MB)</p>
                    </>
                  )}
                </div>
              </div>

              {/* Preview */}
              <div>
                <h3 className="text-sm font-semibold text-gray-900 mb-3">Preview</h3>
                <div className="border border-gray-200 rounded-xl p-4">
                  <div className="flex items-center gap-2 mb-3">
                    {settings.logoUrl ? (
                      <img src={settings.logoUrl} alt="" className="w-8 h-8 rounded-lg object-cover" />
                    ) : (
                      <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: settings.brandColor }}>
                        <Store size={16} className="text-white" />
                      </div>
                    )}
                    <span className="font-bold" style={{ color: settings.brandColor }}>{settings.storeName}</span>
                  </div>
                  <div className="flex gap-2">
                    <button className="px-4 py-2 text-white rounded-lg text-sm font-medium" style={{ backgroundColor: settings.brandColor }}>Primary Button</button>
                    <button className="px-4 py-2 rounded-lg text-sm font-medium border-2" style={{ borderColor: settings.brandColor, color: settings.brandColor }}>Secondary</button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
