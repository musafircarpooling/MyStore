import { Store, Mail, Phone, MapPin } from 'lucide-react';
import { useStore } from '@/context/StoreContext';

export function Footer() {
  const { settings } = useStore();

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <div className="flex items-center gap-2 mb-4">
              {settings.logoUrl ? (
                <img src={settings.logoUrl} alt={settings.storeName} className="w-9 h-9 rounded-xl object-cover" />
              ) : (
                <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: `linear-gradient(135deg, ${settings.brandColor}, ${settings.brandColor}bb)` }}>
                  <Store size={18} className="text-white" />
                </div>
              )}
              <div>
                <span className="text-xl font-extrabold text-white">{settings.storeName}</span>
                <span className="block text-[10px] text-gray-500 -mt-1">Premium Online Store</span>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-gray-400">{settings.storeDescription}</p>
            <div className="flex gap-3 mt-4">
              {['Facebook', 'Instagram', 'Twitter', 'WhatsApp'].map(s => (
                <button key={s} className="w-9 h-9 rounded-lg bg-gray-800 flex items-center justify-center text-xs font-bold text-gray-400 hover:text-white transition-colors" style={{ ['--tw-hover-bg' as string]: settings.brandColor }}>
                  {s[0]}
                </button>
              ))}
            </div>
          </div>
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2.5">
              {['Shop All', 'New Arrivals', 'Best Sellers', 'Sale', 'Gift Cards', 'Track Order'].map(l => (
                <li key={l}><a href="#" className="text-sm hover:text-white transition-colors hover:pl-1 duration-200 inline-block">{l}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-white font-semibold mb-4">Customer Service</h3>
            <ul className="space-y-2.5">
              {['Contact Us', 'Shipping Policy', 'Returns & Exchanges', 'FAQs', 'Size Guide', 'Payment Methods'].map(l => (
                <li key={l}><a href="#" className="text-sm hover:text-white transition-colors hover:pl-1 duration-200 inline-block">{l}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-white font-semibold mb-4">Contact Info</h3>
            <div className="space-y-3 text-sm">
              <p className="flex items-center gap-2"><MapPin size={16} style={{ color: settings.brandColor }} /> {settings.storeAddress}</p>
              <p className="flex items-center gap-2"><Phone size={16} style={{ color: settings.brandColor }} /> {settings.storePhone}</p>
              <p className="flex items-center gap-2"><Mail size={16} style={{ color: settings.brandColor }} /> {settings.storeEmail}</p>
            </div>
            <div className="mt-4">
              <h4 className="text-xs font-semibold text-gray-400 mb-2 uppercase">We Accept</h4>
              <div className="flex gap-2 flex-wrap">
                {settings.enableJazzCash && <span className="text-[10px] bg-gray-800 px-2.5 py-1.5 rounded-md font-medium text-gray-300">JazzCash</span>}
                {settings.enableEasyPaisa && <span className="text-[10px] bg-gray-800 px-2.5 py-1.5 rounded-md font-medium text-gray-300">EasyPaisa</span>}
                {settings.enableCard && <span className="text-[10px] bg-gray-800 px-2.5 py-1.5 rounded-md font-medium text-gray-300">Visa/MC</span>}
                {settings.enableCOD && <span className="text-[10px] bg-gray-800 px-2.5 py-1.5 rounded-md font-medium text-gray-300">COD</span>}
                {settings.enableBankTransfer && <span className="text-[10px] bg-gray-800 px-2.5 py-1.5 rounded-md font-medium text-gray-300">Bank</span>}
              </div>
            </div>
          </div>
        </div>
        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-500">© 2024 {settings.storeName}. All rights reserved. Made in 🇵🇰 Pakistan</p>
          <div className="flex gap-6 text-sm text-gray-500">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Refund Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
