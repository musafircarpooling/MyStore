import { useCart } from '@/context/CartContext';
import { CheckCircle2 } from 'lucide-react';

export function Notification() {
  const { notification } = useCart();
  if (!notification) return null;

  return (
    <div className="fixed top-20 right-4 z-[200] animate-slide-down">
      <div className="bg-gray-900 text-white px-4 py-3 rounded-xl shadow-2xl flex items-center gap-2 text-sm font-medium max-w-xs">
        <CheckCircle2 size={16} className="text-green-400 flex-shrink-0" />
        <span>{notification}</span>
      </div>
    </div>
  );
}
