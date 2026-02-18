import { useState } from 'react';
import { Search, Eye, X, Package, Truck, CheckCircle2, Clock, XCircle, Image, ShieldCheck, ShieldX, Download } from 'lucide-react';
import type { Order } from '@/data/store';
import { useStore } from '@/context/StoreContext';

const statusColors: Record<string, string> = {
  pending: 'bg-gray-100 text-gray-700',
  processing: 'bg-amber-100 text-amber-700',
  shipped: 'bg-blue-100 text-blue-700',
  delivered: 'bg-green-100 text-green-700',
  cancelled: 'bg-red-100 text-red-700',
};

const statusIcons: Record<string, typeof Clock> = {
  pending: Clock,
  processing: Package,
  shipped: Truck,
  delivered: CheckCircle2,
  cancelled: XCircle,
};

export function AdminOrders() {
  const { orders, updateOrderStatus, verifyOrderPayment, fmtPrice, settings } = useStore();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [showScreenshot, setShowScreenshot] = useState<string | null>(null);

  const filtered = orders.filter(o => {
    const matchesSearch = o.id.toLowerCase().includes(search.toLowerCase()) || o.customer.name.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = !statusFilter || o.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleUpdateStatus = (orderId: string, status: Order['status']) => {
    updateOrderStatus(orderId, status);
    if (selectedOrder?.id === orderId) {
      setSelectedOrder(prev => prev ? { ...prev, status } : null);
    }
  };

  const ordersWithScreenshots = orders.filter(o => o.paymentScreenshot).length;
  const verifiedPayments = orders.filter(o => o.paymentVerified).length;

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Orders</h1>
        <p className="text-sm text-gray-500 mt-1">{orders.length} total orders</p>
      </div>

      {/* Status Filter Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3 mb-6">
        {['all', 'pending', 'processing', 'shipped', 'delivered'].map(s => {
          const count = s === 'all' ? orders.length : orders.filter(o => o.status === s).length;
          return (
            <button key={s} onClick={() => setStatusFilter(s === 'all' ? '' : s)}
              className={`p-3 rounded-xl text-center border transition-colors ${statusFilter === s || (s === 'all' && !statusFilter) ? 'border-indigo-200 bg-indigo-50' : 'border-gray-100 bg-white hover:bg-gray-50'}`}>
              <p className="text-xl font-bold text-gray-900">{count}</p>
              <p className="text-xs text-gray-500 capitalize">{s}</p>
            </button>
          );
        })}
        {/* Payment Screenshots */}
        <button onClick={() => {}} className="p-3 rounded-xl text-center border border-gray-100 bg-white">
          <p className="text-xl font-bold text-purple-600">{ordersWithScreenshots}</p>
          <p className="text-xs text-gray-500">Screenshots</p>
        </button>
        <button onClick={() => {}} className="p-3 rounded-xl text-center border border-gray-100 bg-white">
          <p className="text-xl font-bold text-green-600">{verifiedPayments}</p>
          <p className="text-xs text-gray-500">Verified</p>
        </button>
      </div>

      {/* Search */}
      <div className="bg-white rounded-2xl border border-gray-100 p-4 mb-6">
        <div className="relative">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input type="text" placeholder="Search orders..." value={search} onChange={e => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
        </div>
      </div>

      {/* Orders Table */}
      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
                <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-6 py-4">Order</th>
                <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-6 py-4 hidden sm:table-cell">Customer</th>
                <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-6 py-4 hidden md:table-cell">Date</th>
                <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-6 py-4">Total</th>
                <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-6 py-4">Status</th>
                <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-6 py-4 hidden lg:table-cell">Payment</th>
                <th className="text-right text-xs font-semibold text-gray-500 uppercase tracking-wider px-6 py-4">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filtered.map(order => {
                const StatusIcon = statusIcons[order.status];
                return (
                  <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4">
                      <p className="text-sm font-medium text-indigo-600">{order.id}</p>
                      <p className="text-xs text-gray-500 sm:hidden">{order.customer.name}</p>
                    </td>
                    <td className="px-6 py-4 hidden sm:table-cell">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center text-xs font-bold text-gray-600">{order.customer.avatar}</div>
                        <div>
                          <p className="text-sm font-medium text-gray-900">{order.customer.name}</p>
                          <p className="text-xs text-gray-500">{order.customer.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-500 hidden md:table-cell">{order.date}</td>
                    <td className="px-6 py-4 text-sm font-semibold">{fmtPrice(order.total)}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium ${statusColors[order.status]}`}>
                        <StatusIcon size={12} /> {order.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 hidden lg:table-cell">
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-gray-500">{order.paymentMethod}</span>
                        {order.paymentScreenshot && (
                          <button onClick={() => setShowScreenshot(order.paymentScreenshot!)}
                            className="p-1 bg-purple-100 rounded-md text-purple-600 hover:bg-purple-200 transition-colors" title="View Screenshot">
                            <Image size={12} />
                          </button>
                        )}
                        {order.paymentVerified && (
                          <span className="p-1 bg-green-100 rounded-md text-green-600" title="Payment Verified">
                            <ShieldCheck size={12} />
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button onClick={() => setSelectedOrder(order)} className="p-2 hover:bg-gray-100 rounded-lg text-gray-400 hover:text-gray-600">
                        <Eye size={16} />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Screenshot Modal */}
      {showScreenshot && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setShowScreenshot(null)} />
          <div className="relative bg-white rounded-2xl shadow-xl max-w-lg w-full p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold flex items-center gap-2"><Image size={20} className="text-purple-600" /> Payment Screenshot</h2>
              <button onClick={() => setShowScreenshot(null)} className="p-2 hover:bg-gray-100 rounded-lg"><X size={20} /></button>
            </div>
            <img src={showScreenshot} alt="Payment Screenshot" className="w-full rounded-xl border border-gray-200" />
          </div>
        </div>
      )}

      {/* Order Detail Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setSelectedOrder(null)} />
          <div className="relative bg-white rounded-2xl shadow-xl max-w-lg w-full max-h-[90vh] overflow-y-auto p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold">Order {selectedOrder.id}</h2>
              <button onClick={() => setSelectedOrder(null)} className="p-2 hover:bg-gray-100 rounded-lg"><X size={20} /></button>
            </div>
            <div className="space-y-4">
              {/* Customer */}
              <div className="bg-gray-50 rounded-xl p-4">
                <h3 className="text-sm font-semibold mb-2">Customer</h3>
                <p className="text-sm">{selectedOrder.customer.name}</p>
                <p className="text-xs text-gray-500">{selectedOrder.customer.email} • {selectedOrder.customer.phone}</p>
              </div>

              {/* Shipping */}
              <div className="bg-gray-50 rounded-xl p-4">
                <h3 className="text-sm font-semibold mb-2">Shipping Address</h3>
                <p className="text-sm text-gray-600">{selectedOrder.shippingAddress}</p>
              </div>

              {/* Items */}
              <div className="bg-gray-50 rounded-xl p-4">
                <h3 className="text-sm font-semibold mb-2">Items</h3>
                {selectedOrder.items.map(item => (
                  <div key={item.product.id} className="flex items-center gap-3 mt-2">
                    <img src={item.product.images[0]} alt="" className="w-10 h-10 rounded-lg object-cover" />
                    <div className="flex-1">
                      <p className="text-sm font-medium">{item.product.name}</p>
                      <p className="text-xs text-gray-500">Qty: {item.quantity}</p>
                    </div>
                    <span className="text-sm font-semibold">{fmtPrice(item.product.price * item.quantity)}</span>
                  </div>
                ))}
                <div className="border-t border-gray-200 mt-3 pt-3 flex justify-between font-semibold">
                  <span>Total</span>
                  <span>{fmtPrice(selectedOrder.total)}</span>
                </div>
              </div>

              {/* Payment Info */}
              <div className="bg-indigo-50 rounded-xl p-4">
                <h3 className="text-sm font-semibold text-indigo-700 mb-2 flex items-center gap-2">
                  💳 Payment Information
                </h3>
                <p className="text-sm"><span className="text-gray-500">Method:</span> {selectedOrder.paymentMethod}</p>
                <p className="text-sm mt-1">
                  <span className="text-gray-500">Status:</span>{' '}
                  {selectedOrder.paymentVerified ? (
                    <span className="text-green-600 font-medium">✅ Verified</span>
                  ) : selectedOrder.paymentScreenshot ? (
                    <span className="text-amber-600 font-medium">⏳ Screenshot Uploaded - Pending Verification</span>
                  ) : (
                    <span className="text-gray-500">No screenshot</span>
                  )}
                </p>

                {/* Screenshot Preview */}
                {selectedOrder.paymentScreenshot && (
                  <div className="mt-3">
                    <p className="text-xs font-medium text-gray-600 mb-2">Payment Screenshot:</p>
                    <img src={selectedOrder.paymentScreenshot} alt="Payment" className="w-full max-h-48 object-contain rounded-xl border-2 border-indigo-200 cursor-pointer"
                      onClick={() => setShowScreenshot(selectedOrder.paymentScreenshot!)} />
                    
                    {/* Verify/Reject Buttons */}
                    <div className="flex gap-2 mt-3">
                      {!selectedOrder.paymentVerified ? (
                        <button onClick={() => {
                          verifyOrderPayment(selectedOrder.id, true);
                          setSelectedOrder(prev => prev ? { ...prev, paymentVerified: true } : null);
                        }}
                          className="flex-1 flex items-center justify-center gap-2 py-2 bg-green-600 text-white rounded-xl text-sm font-medium hover:bg-green-700 transition-colors">
                          <ShieldCheck size={16} /> Verify Payment
                        </button>
                      ) : (
                        <button onClick={() => {
                          verifyOrderPayment(selectedOrder.id, false);
                          setSelectedOrder(prev => prev ? { ...prev, paymentVerified: false } : null);
                        }}
                          className="flex-1 flex items-center justify-center gap-2 py-2 bg-red-600 text-white rounded-xl text-sm font-medium hover:bg-red-700 transition-colors">
                          <ShieldX size={16} /> Revoke Verification
                        </button>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Update Status */}
              <div>
                <h3 className="text-sm font-semibold mb-2">Update Status</h3>
                <div className="flex flex-wrap gap-2">
                  {(['pending', 'processing', 'shipped', 'delivered', 'cancelled'] as const).map(s => (
                    <button key={s} onClick={() => handleUpdateStatus(selectedOrder.id, s)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium capitalize border transition-colors ${selectedOrder.status === s ? statusColors[s] + ' border-current' : 'border-gray-200 text-gray-500 hover:bg-gray-50'}`}>
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              {/* Generate Invoice for this order */}
              <button onClick={() => {
                const invoiceHTML = `<!DOCTYPE html><html><head><title>Invoice - ${selectedOrder.id}</title>
                <style>
                  @page{margin:20mm;size:A4}body{font-family:'Segoe UI',Arial,sans-serif;margin:0;padding:20px;color:#333}.ib{max-width:700px;margin:auto;border:2px solid #6366f1;border-radius:16px;overflow:hidden}.hd{background:linear-gradient(135deg,#6366f1,#8b5cf6);color:#fff;padding:30px;display:flex;align-items:center;justify-content:space-between}.hd h1{margin:0;font-size:28px}.sc{padding:24px 30px}.ig{display:grid;grid-template-columns:1fr 1fr;gap:24px;margin-bottom:24px}.ibx h3{margin:0 0 8px;font-size:11px;text-transform:uppercase;letter-spacing:1px;color:#6366f1}.ibx p{margin:3px 0;font-size:13px;color:#555}table{width:100%;border-collapse:collapse}thead th{background:#f8f9fa;padding:12px;text-align:left;font-size:11px;text-transform:uppercase;color:#666;border-bottom:2px solid #e5e7eb}td{padding:10px 12px;border-bottom:1px solid #f0f0f0;font-size:13px}.tr{margin-top:16px;border-top:2px solid #e5e7eb;padding-top:16px}.trow{display:flex;justify-content:space-between;padding:6px 0;font-size:14px}.gt{font-size:20px;font-weight:800;color:#6366f1;border-top:2px solid #6366f1;padding-top:12px;margin-top:8px}.ft{background:#f9fafb;padding:20px 30px;text-align:center;border-top:1px solid #e5e7eb}.ft p{margin:3px 0;font-size:12px;color:#999}@media print{body{padding:0}.ib{border:none}}
                </style></head><body>
                <div class="ib">
                  <div class="hd"><div>${settings.logoUrl ? `<img src="${settings.logoUrl}" style="width:40px;height:40px;border-radius:8px;margin-bottom:4px;object-fit:cover" />` : ''}<h1>${settings.storeName}</h1><p style="margin:4px 0 0;font-size:13px;opacity:.9">${settings.storeAddress}</p></div><div style="text-align:right"><h2 style="margin:0;font-size:20px;opacity:.9">INVOICE</h2><p style="margin:4px 0 0;font-size:13px;opacity:.8"><strong>${selectedOrder.id}</strong></p><p style="margin:4px 0 0;font-size:13px;opacity:.8">${selectedOrder.date}</p></div></div>
                  <div class="sc">
                    <div class="ig"><div class="ibx"><h3>Bill To</h3><p><strong>${selectedOrder.customer.name}</strong></p><p>${selectedOrder.customer.email}</p><p>${selectedOrder.customer.phone}</p><p>${selectedOrder.shippingAddress}</p></div><div class="ibx" style="text-align:right"><h3>From</h3><p><strong>${settings.storeName}</strong></p><p>${settings.storeEmail}</p><p>${settings.storePhone}</p></div></div>
                    <table><thead><tr><th>Item</th><th style="text-align:center">Qty</th><th style="text-align:right">Price</th><th style="text-align:right">Total</th></tr></thead><tbody>
                    ${selectedOrder.items.map(it => `<tr><td>${it.product.name}</td><td style="text-align:center">${it.quantity}</td><td style="text-align:right">Rs. ${it.product.price.toLocaleString()}</td><td style="text-align:right;font-weight:600">Rs. ${(it.product.price * it.quantity).toLocaleString()}</td></tr>`).join('')}
                    </tbody></table>
                    <div class="tr"><div class="trow"><span>Payment Method</span><span>${selectedOrder.paymentMethod}</span></div><div class="trow gt"><span>Total Amount</span><span>Rs. ${selectedOrder.total.toLocaleString()}</span></div></div>
                  </div>
                  <div class="ft"><p><strong>${settings.storeName}</strong> — Thank you!</p><p>${settings.storePhone} | ${settings.storeEmail}</p></div>
                </div></body></html>`;
                const w = window.open('', '_blank');
                if (w) { w.document.write(invoiceHTML); w.document.close(); setTimeout(() => w.print(), 500); }
              }}
                className="w-full flex items-center justify-center gap-2 py-2.5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl text-sm font-bold hover:from-indigo-700 hover:to-purple-700 transition-all">
                <Download size={16} /> Print / Download Invoice
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
