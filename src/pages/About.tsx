import { Store, Users, Award, Globe, Heart, Truck, ShieldCheck, Clock } from 'lucide-react';

export function About() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 animate-fade-in">
      <div className="text-center mb-12 sm:mb-16">
        <span className="inline-block px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-xs font-semibold mb-3">About Us</span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900">About ShopVista</h1>
        <p className="text-gray-500 mt-3 max-w-2xl mx-auto text-sm sm:text-base">Pakistan's leading online shopping platform, delivering quality products at affordable prices across the nation.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12 items-center mb-16 sm:mb-20">
        <div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900 mb-4">Our Story</h2>
          <p className="text-gray-600 leading-relaxed mb-4 text-sm sm:text-base">
            Founded in 2020, ShopVista started as a small passion project to bring premium products to Pakistani consumers at fair prices. Today, we serve over 50,000 customers across 100+ cities with our curated selection of products.
          </p>
          <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
            We believe in quality, authenticity, and exceptional customer service. Every product is carefully vetted and we offer hassle-free returns, COD, and doorstep delivery.
          </p>
          <div className="flex flex-wrap gap-3 mt-6">
            {[
              { icon: ShieldCheck, label: '100% Genuine' },
              { icon: Truck, label: 'Fast Delivery' },
              { icon: Clock, label: '24/7 Support' },
              { icon: Heart, label: 'Customer First' },
            ].map(item => (
              <span key={item.label} className="flex items-center gap-1.5 bg-indigo-50 text-indigo-700 px-3 py-1.5 rounded-full text-xs font-semibold">
                <item.icon size={14} /> {item.label}
              </span>
            ))}
          </div>
        </div>
        <div className="bg-gradient-to-br from-indigo-100 to-purple-100 rounded-3xl p-8 aspect-square flex items-center justify-center">
          <Store size={100} className="text-indigo-600/20" />
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-8 mb-16 sm:mb-20">
        {[
          { icon: Users, value: '50,000+', label: 'Happy Customers' },
          { icon: Store, value: '1,000+', label: 'Products' },
          { icon: Globe, value: '100+', label: 'Cities Covered' },
          { icon: Award, value: '99%', label: 'Satisfaction Rate' },
        ].map(s => (
          <div key={s.label} className="text-center bg-gray-50 rounded-2xl p-5 sm:p-6 hover:shadow-lg transition-shadow">
            <s.icon size={28} className="mx-auto text-indigo-600 mb-3" />
            <p className="text-xl sm:text-2xl font-extrabold text-gray-900">{s.value}</p>
            <p className="text-xs sm:text-sm text-gray-500">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="text-center mb-8 sm:mb-12">
        <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900 mb-4">Our Team</h2>
        <p className="text-gray-500 text-sm">Meet the people behind ShopVista</p>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {[
          { name: 'Ahmad Ali', role: 'CEO & Founder', avatar: 'AA' },
          { name: 'Fatima Noor', role: 'Head of Design', avatar: 'FN' },
          { name: 'Usman Khan', role: 'CTO', avatar: 'UK' },
          { name: 'Sara Malik', role: 'Customer Success', avatar: 'SM' },
        ].map(t => (
          <div key={t.name} className="text-center bg-white border border-gray-100 rounded-2xl p-5 sm:p-6 hover:shadow-lg transition-shadow">
            <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-indigo-400 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4 text-white text-lg sm:text-xl font-bold">
              {t.avatar}
            </div>
            <h3 className="font-bold text-gray-900 text-sm sm:text-base">{t.name}</h3>
            <p className="text-xs sm:text-sm text-gray-500">{t.role}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
