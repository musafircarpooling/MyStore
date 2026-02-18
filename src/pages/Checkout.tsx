import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { CreditCard, Lock, ChevronRight, CheckCircle2, Truck, Upload, Copy, CheckCircle, Download, FileText, Camera } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { useStore } from '@/context/StoreContext';

export function Checkout() {
  const { items, totalPrice, clearCart } = useCart();
  const { fmtPrice, settings, paymentMethods, addOrder } = useStore();
  const [step, setStep] = useState(1);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [placedOrderId, setPlacedOrderId] = useState('');
  const [selectedPayment, setSelectedPayment] = useState<string>('');
  const [screenshot, setScreenshot] = useState<string>('');
  const [screenshotUploaded, setScreenshotUploaded] = useState(false);
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const invoiceRef = useRef<HTMLDivElement>(null);

  const [shippingForm, setShippingForm] = useState({
    fullName: 'Ahmed Khan',
    phone: '+92 300 1234567',
    email: 'ahmed@example.com',
    address: 'House 12, Block F, DHA Phase 5',
    city: 'Lahore',
    postalCode: '54000',
    province: 'Punjab',
  });

  const shipping = totalPrice >= settings.freeShippingMin ? 0 : settings.shippingFee;
  const finalTotal = totalPrice + shipping;

  const activeMethods = paymentMethods.filter(m => m.active).sort((a, b) => a.order - b.order);
  const selectedMethod = paymentMethods.find(m => m.id === selectedPayment);
  const needsScreenshot = selectedMethod && (selectedMethod.type === 'bank' || selectedMethod.type === 'mobile_wallet');

  const copyToClipboard = (text: string, fieldId: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(fieldId);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const handleScreenshotUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (ev) => {
        setScreenshot(ev.target?.result as string);
        setScreenshotUploaded(true);
      };
      reader.readAsDataURL(file);
    }
  };

  const handlePlaceOrder = () => {
    const orderId = `ORD-${Math.floor(Math.random() * 9000 + 1000)}`;
    setPlacedOrderId(orderId);

    addOrder({
      id: orderId,
      items: items.map(i => ({ product: i.product, quantity: i.quantity })),
      total: finalTotal,
      status: 'pending',
      customer: {
        id: `cust-${Date.now()}`,
        name: shippingForm.fullName,
        email: shippingForm.email,
        phone: shippingForm.phone,
        orders: 1,
        totalSpent: finalTotal,
        joinDate: new Date().toISOString().split('T')[0],
        avatar: shippingForm.fullName.split(' ').map(n => n[0]).join('').toUpperCase(),
      },
      date: new Date().toISOString().split('T')[0],
      shippingAddress: `${shippingForm.address}, ${shippingForm.city}, ${shippingForm.province} ${shippingForm.postalCode}`,
      paymentMethod: selectedMethod?.name || 'Cash on Delivery',
      paymentScreenshot: screenshot || undefined,
      paymentVerified: false,
    });

    setOrderPlaced(true);
    clearCart();
  };

  const handleDownloadInvoice = () => {
    const invoiceHTML = generateInvoiceHTML();
    const printWindow = window.open('', '_blank');
    if (printWindow) {
      printWindow.document.write(invoiceHTML);
      printWindow.document.close();
      setTimeout(() => {
        printWindow.print();
      }, 500);
    }
  };

  const generateInvoiceHTML = () => {
    const itemsHTML = items.length > 0 ? items.map(item => `
      <tr>
        <td style="padding:10px 12px;border-bottom:1px solid #f0f0f0;font-size:13px;">${item.product.name}</td>
        <td style="padding:10px 12px;border-bottom:1px solid #f0f0f0;text-align:center;font-size:13px;">${item.quantity}</td>
        <td style="padding:10px 12px;border-bottom:1px solid #f0f0f0;text-align:right;font-size:13px;">Rs. ${item.product.price.toLocaleString('en-PK')}</td>
        <td style="padding:10px 12px;border-bottom:1px solid #f0f0f0;text-align:right;font-size:13px;font-weight:600;">Rs. ${(item.product.price * item.quantity).toLocaleString('en-PK')}</td>
      </tr>
    `).join('') : `
      <tr><td colspan="4" style="padding:10px 12px;text-align:center;color:#999;">Order items</td></tr>
    `;

    return `<!DOCTYPE html>
<html>
<head>
  <title>Invoice - ${placedOrderId}</title>
  <style>
    @page { margin: 20mm; size: A4; }
    body { font-family: 'Segoe UI', Arial, sans-serif; margin: 0; padding: 20px; color: #333; }
    .invoice-box { max-width: 700px; margin: auto; border: 2px solid #6366f1; border-radius: 16px; overflow: hidden; }
    .header { background: linear-gradient(135deg, #6366f1, #8b5cf6); color: white; padding: 30px; display: flex; align-items: center; justify-content: space-between; }
    .header h1 { margin: 0; font-size: 28px; }
    .header .invoice-title { text-align: right; }
    .header .invoice-title h2 { margin: 0; font-size: 20px; opacity: 0.9; }
    .header .invoice-title p { margin: 4px 0 0; font-size: 13px; opacity: 0.8; }
    .section { padding: 24px 30px; }
    .info-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; margin-bottom: 24px; }
    .info-box h3 { margin: 0 0 8px; font-size: 11px; text-transform: uppercase; letter-spacing: 1px; color: #6366f1; }
    .info-box p { margin: 3px 0; font-size: 13px; color: #555; }
    table { width: 100%; border-collapse: collapse; }
    thead th { background: #f8f9fa; padding: 12px; text-align: left; font-size: 11px; text-transform: uppercase; letter-spacing: 0.5px; color: #666; border-bottom: 2px solid #e5e7eb; }
    .totals { margin-top: 16px; border-top: 2px solid #e5e7eb; padding-top: 16px; }
    .total-row { display: flex; justify-content: space-between; padding: 6px 0; font-size: 14px; }
    .grand-total { font-size: 20px; font-weight: 800; color: #6366f1; border-top: 2px solid #6366f1; padding-top: 12px; margin-top: 8px; }
    .payment-box { background: #f0f4ff; border-radius: 12px; padding: 16px; margin-top: 20px; }
    .payment-box h3 { margin: 0 0 8px; font-size: 14px; color: #6366f1; }
    .payment-box p { margin: 3px 0; font-size: 13px; color: #555; }
    .footer { background: #f9fafb; padding: 20px 30px; text-align: center; border-top: 1px solid #e5e7eb; }
    .footer p { margin: 3px 0; font-size: 12px; color: #999; }
    .stamp { display: inline-block; border: 3px solid #22c55e; color: #22c55e; padding: 8px 20px; border-radius: 8px; font-weight: 800; font-size: 14px; transform: rotate(-5deg); margin-top: 12px; }
    @media print { body { padding: 0; } .invoice-box { border: none; } }
  </style>
</head>
<body>
  <div class="invoice-box">
    <div class="header">
      <div>
        ${settings.logoUrl ? `<img src="${settings.logoUrl}" alt="${settings.storeName}" style="width:48px;height:48px;border-radius:8px;margin-bottom:8px;object-fit:cover;" />` : ''}
        <h1>${settings.storeName}</h1>
        <p style="margin:4px 0 0;font-size:13px;opacity:0.9;">${settings.storeAddress}</p>
      </div>
      <div class="invoice-title">
        <h2>INVOICE</h2>
        <p><strong>${placedOrderId}</strong></p>
        <p>Date: ${new Date().toLocaleDateString('en-PK', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
      </div>
    </div>
    
    <div class="section">
      <div class="info-grid">
        <div class="info-box">
          <h3>Bill To</h3>
          <p><strong>${shippingForm.fullName}</strong></p>
          <p>${shippingForm.email}</p>
          <p>${shippingForm.phone}</p>
          <p>${shippingForm.address}</p>
          <p>${shippingForm.city}, ${shippingForm.province} ${shippingForm.postalCode}</p>
        </div>
        <div class="info-box" style="text-align:right;">
          <h3>From</h3>
          <p><strong>${settings.storeName}</strong></p>
          <p>${settings.storeEmail}</p>
          <p>${settings.storePhone}</p>
          <p>${settings.storeAddress}</p>
        </div>
      </div>

      <table>
        <thead>
          <tr>
            <th>Item</th>
            <th style="text-align:center;">Qty</th>
            <th style="text-align:right;">Price</th>
            <th style="text-align:right;">Total</th>
          </tr>
        </thead>
        <tbody>
          ${itemsHTML}
        </tbody>
      </table>

      <div class="totals">
        <div class="total-row"><span>Subtotal</span><span>Rs. ${totalPrice.toLocaleString('en-PK')}</span></div>
        <div class="total-row"><span>Shipping</span><span>${shipping === 0 ? 'Free' : `Rs. ${shipping.toLocaleString('en-PK')}`}</span></div>
        <div class="total-row grand-total"><span>Total Amount</span><span>Rs. ${finalTotal.toLocaleString('en-PK')}</span></div>
      </div>

      <div class="payment-box">
        <h3>💳 Payment Information</h3>
        <p><strong>Method:</strong> ${selectedMethod?.name || 'Cash on Delivery'}</p>
        ${selectedMethod?.accountHolderName ? `<p><strong>Account:</strong> ${selectedMethod.accountHolderName}</p>` : ''}
        ${selectedMethod?.accountNumber ? `<p><strong>Account No:</strong> ${selectedMethod.accountNumber}</p>` : ''}
        ${selectedMethod?.ibanNumber ? `<p><strong>IBAN:</strong> ${selectedMethod.ibanNumber}</p>` : ''}
        ${selectedMethod?.bankName ? `<p><strong>Bank:</strong> ${selectedMethod.bankName}</p>` : ''}
        <p><strong>Status:</strong> ${screenshot ? '✅ Payment Screenshot Uploaded' : '⏳ Payment Pending'}</p>
      </div>

      <div style="text-align:center;margin-top:20px;">
        <div class="stamp">INVOICE GENERATED</div>
      </div>
    </div>

    <div class="footer">
      <p><strong>${settings.storeName}</strong> — Thank you for your purchase!</p>
      <p>${settings.storePhone} | ${settings.storeEmail}</p>
      <p>This is a computer-generated invoice.</p>
    </div>
  </div>
</body>
</html>`;
  };

  // Order Confirmation Screen
  if (orderPlaced) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-12 animate-fade-in">
        <div className="bg-white border border-gray-200 rounded-3xl p-6 sm:p-8 text-center">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 size={40} className="text-green-600" />
          </div>
          <h1 className="text-2xl font-extrabold text-gray-900">Order Confirmed! 🎉</h1>
          <p className="text-gray-500 mt-2">Thank you for your purchase. Your order <span className="font-bold text-indigo-600">{placedOrderId}</span> has been placed successfully.</p>
          
          <div className="bg-green-50 rounded-xl p-4 mt-6 text-sm text-green-700">
            <Truck size={20} className="inline mr-2" />
            Estimated delivery: 3-5 business days
          </div>

          {/* Payment Method Info */}
          {selectedMethod && (
            <div className="bg-indigo-50 rounded-xl p-4 mt-4 text-left">
              <h3 className="text-sm font-bold text-indigo-700 mb-2 flex items-center gap-2">
                <CreditCard size={16} /> Payment Details
              </h3>
              <div className="space-y-1 text-sm text-gray-600">
                <p><span className="text-gray-400">Method:</span> {selectedMethod.icon} {selectedMethod.name}</p>
                {screenshot && <p className="text-green-600 font-medium">✅ Payment screenshot uploaded</p>}
                {!screenshot && needsScreenshot && <p className="text-amber-600 font-medium">⏳ Payment verification pending</p>}
              </div>
            </div>
          )}

          {/* Download Invoice Button */}
          <div className="mt-6 space-y-3">
            <button onClick={handleDownloadInvoice}
              className="w-full flex items-center justify-center gap-2 py-3.5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-bold hover:from-indigo-700 hover:to-purple-700 transition-all shadow-lg">
              <Download size={18} /> Download Invoice
            </button>
            <Link to="/shop" className="block w-full py-3.5 border-2 border-indigo-200 text-indigo-600 rounded-xl font-bold hover:bg-indigo-50 transition-all text-center">
              Continue Shopping
            </Link>
          </div>

          {/* Invoice Preview */}
          <div ref={invoiceRef} className="mt-8 text-left">
            <p className="text-xs text-gray-400 uppercase tracking-wider mb-3 text-center">Invoice Preview</p>
            <div className="border-2 border-gray-200 rounded-2xl overflow-hidden">
              {/* Header */}
              <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white p-5 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {settings.logoUrl ? (
                    <img src={settings.logoUrl} alt={settings.storeName} className="w-10 h-10 rounded-lg object-cover" />
                  ) : (
                    <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center font-bold text-lg">
                      {settings.storeName[0]}
                    </div>
                  )}
                  <div>
                    <h3 className="font-bold text-base">{settings.storeName}</h3>
                    <p className="text-xs opacity-80">{settings.storeAddress}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xs opacity-80">INVOICE</p>
                  <p className="font-bold text-sm">{placedOrderId}</p>
                  <p className="text-xs opacity-80">{new Date().toLocaleDateString()}</p>
                </div>
              </div>

              <div className="p-5 space-y-4">
                {/* Customer Info */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-[10px] uppercase tracking-wider text-indigo-600 font-bold mb-1">Bill To</p>
                    <p className="text-sm font-semibold">{shippingForm.fullName}</p>
                    <p className="text-xs text-gray-500">{shippingForm.phone}</p>
                    <p className="text-xs text-gray-500">{shippingForm.city}, {shippingForm.province}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] uppercase tracking-wider text-indigo-600 font-bold mb-1">Payment</p>
                    <p className="text-sm font-semibold">{selectedMethod?.name || 'COD'}</p>
                    <p className="text-xs text-gray-500">{screenshot ? '✅ Paid' : '⏳ Pending'}</p>
                  </div>
                </div>

                {/* Items Table (just showing totals since cart is cleared) */}
                <div className="border-t border-b border-gray-100 py-3">
                  <div className="flex justify-between text-xs text-gray-400 uppercase tracking-wider mb-2 px-1">
                    <span>Items ordered</span>
                    <span>Amount</span>
                  </div>
                  <div className="flex justify-between items-center py-1 px-1">
                    <span className="text-sm text-gray-600">Order total ({placedOrderId})</span>
                    <span className="text-sm font-bold">{fmtPrice(finalTotal)}</span>
                  </div>
                </div>

                {/* Totals */}
                <div className="bg-indigo-50 rounded-xl p-3">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-indigo-700">Grand Total</span>
                    <span className="text-xl font-extrabold text-indigo-700">{fmtPrice(finalTotal)}</span>
                  </div>
                </div>
              </div>

              <div className="bg-gray-50 px-5 py-3 text-center">
                <p className="text-[10px] text-gray-400">{settings.storeName} • {settings.storePhone} • {settings.storeEmail}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="max-w-lg mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-gray-900">Your cart is empty</h1>
        <Link to="/shop" className="text-indigo-600 hover:underline mt-4 inline-block">Continue Shopping</Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
      <nav className="flex items-center gap-2 text-sm text-gray-500 mb-6">
        <Link to="/" className="hover:text-gray-700">Home</Link>
        <ChevronRight size={14} />
        <span className="text-gray-900 font-medium">Checkout</span>
      </nav>

      {/* Steps */}
      <div className="flex items-center justify-center mb-8">
        {['Shipping', 'Payment', 'Review'].map((s, i) => (
          <div key={s} className="flex items-center">
            <div className={`flex items-center gap-2 px-3 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold ${step > i + 1 ? 'text-green-600' : step === i + 1 ? 'bg-indigo-50 text-indigo-700' : 'text-gray-400'}`}>
              <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${step > i + 1 ? 'bg-green-100 text-green-600' : step === i + 1 ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-400'}`}>
                {step > i + 1 ? '✓' : i + 1}
              </span>
              <span className="hidden sm:inline">{s}</span>
            </div>
            {i < 2 && <div className={`w-8 sm:w-16 h-0.5 mx-1 sm:mx-2 ${step > i + 1 ? 'bg-green-200' : 'bg-gray-200'}`} />}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {/* Step 1: Shipping */}
          {step === 1 && (
            <div className="bg-white border border-gray-200 rounded-2xl p-5 sm:p-6 animate-fade-in">
              <h2 className="text-lg font-bold mb-4">Shipping Information</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div><label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                  <input type="text" value={shippingForm.fullName} onChange={e => setShippingForm(prev => ({ ...prev, fullName: e.target.value }))}
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" /></div>
                <div><label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                  <input type="tel" value={shippingForm.phone} onChange={e => setShippingForm(prev => ({ ...prev, phone: e.target.value }))}
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" /></div>
                <div className="sm:col-span-2"><label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                  <input type="email" value={shippingForm.email} onChange={e => setShippingForm(prev => ({ ...prev, email: e.target.value }))}
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" /></div>
                <div className="sm:col-span-2"><label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
                  <input type="text" value={shippingForm.address} onChange={e => setShippingForm(prev => ({ ...prev, address: e.target.value }))}
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" /></div>
                <div><label className="block text-sm font-medium text-gray-700 mb-1">City</label>
                  <input type="text" value={shippingForm.city} onChange={e => setShippingForm(prev => ({ ...prev, city: e.target.value }))}
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" /></div>
                <div><label className="block text-sm font-medium text-gray-700 mb-1">Postal Code</label>
                  <input type="text" value={shippingForm.postalCode} onChange={e => setShippingForm(prev => ({ ...prev, postalCode: e.target.value }))}
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" /></div>
                <div><label className="block text-sm font-medium text-gray-700 mb-1">Province</label>
                  <select value={shippingForm.province} onChange={e => setShippingForm(prev => ({ ...prev, province: e.target.value }))}
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white">
                    <option>Punjab</option><option>Sindh</option><option>KPK</option><option>Balochistan</option><option>Islamabad</option>
                  </select></div>
                <div><label className="block text-sm font-medium text-gray-700 mb-1">Country</label>
                  <input type="text" defaultValue="Pakistan" disabled className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm bg-gray-50 text-gray-500" /></div>
              </div>
              <button onClick={() => setStep(2)} className="mt-6 w-full py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-bold hover:from-indigo-700 hover:to-purple-700 transition-all shadow-lg">
                Continue to Payment
              </button>
            </div>
          )}

          {/* Step 2: Payment */}
          {step === 2 && (
            <div className="bg-white border border-gray-200 rounded-2xl p-5 sm:p-6 animate-fade-in">
              <h2 className="text-lg font-bold mb-4 flex items-center gap-2"><CreditCard size={20} /> Select Payment Method</h2>
              
              <div className="space-y-3 mb-6">
                {activeMethods.map(method => (
                  <div key={method.id}>
                    <label className={`flex items-start gap-3 p-4 border-2 rounded-xl cursor-pointer transition-all ${selectedPayment === method.id ? 'border-indigo-600 bg-indigo-50' : 'border-gray-200 hover:border-gray-300'}`}>
                      <input type="radio" name="payment" checked={selectedPayment === method.id}
                        onChange={() => { setSelectedPayment(method.id); setScreenshot(''); setScreenshotUploaded(false); }}
                        className="mt-1 text-indigo-600" />
                      <span className="text-2xl">{method.icon}</span>
                      <div className="flex-1">
                        <span className="text-sm font-bold text-gray-900">{method.name}</span>
                        {method.instructions && <p className="text-xs text-gray-500 mt-0.5">{method.instructions}</p>}
                      </div>
                    </label>

                    {/* Show Account Details when selected */}
                    {selectedPayment === method.id && (method.type === 'bank' || method.type === 'mobile_wallet') && (
                      <div className="mt-2 ml-10 bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-4 border border-indigo-100 animate-fade-in">
                        <h4 className="text-xs font-bold text-indigo-700 uppercase tracking-wider mb-3 flex items-center gap-1">
                          <FileText size={12} /> Payment Details — Please transfer to:
                        </h4>
                        <div className="space-y-3">
                          {method.accountHolderName && (
                            <div className="flex items-center justify-between bg-white rounded-lg p-3">
                              <div>
                                <p className="text-[10px] text-gray-400 uppercase">Account Holder Name</p>
                                <p className="text-sm font-bold text-gray-800">{method.accountHolderName}</p>
                              </div>
                              <button onClick={() => copyToClipboard(method.accountHolderName, `ch-${method.id}-holder`)}
                                className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                                {copiedField === `ch-${method.id}-holder` ? <CheckCircle size={16} className="text-green-600" /> : <Copy size={16} className="text-gray-400" />}
                              </button>
                            </div>
                          )}
                          {method.accountNumber && (
                            <div className="flex items-center justify-between bg-white rounded-lg p-3">
                              <div>
                                <p className="text-[10px] text-gray-400 uppercase">Account Number</p>
                                <p className="text-sm font-bold text-gray-800 font-mono tracking-wider">{method.accountNumber}</p>
                              </div>
                              <button onClick={() => copyToClipboard(method.accountNumber, `ch-${method.id}-acc`)}
                                className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                                {copiedField === `ch-${method.id}-acc` ? <CheckCircle size={16} className="text-green-600" /> : <Copy size={16} className="text-gray-400" />}
                              </button>
                            </div>
                          )}
                          {method.ibanNumber && (
                            <div className="flex items-center justify-between bg-white rounded-lg p-3">
                              <div>
                                <p className="text-[10px] text-gray-400 uppercase">IBAN Number</p>
                                <p className="text-sm font-bold text-gray-800 font-mono tracking-wider">{method.ibanNumber}</p>
                              </div>
                              <button onClick={() => copyToClipboard(method.ibanNumber, `ch-${method.id}-iban`)}
                                className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                                {copiedField === `ch-${method.id}-iban` ? <CheckCircle size={16} className="text-green-600" /> : <Copy size={16} className="text-gray-400" />}
                              </button>
                            </div>
                          )}
                          {method.bankName && (
                            <div className="bg-white rounded-lg p-3">
                              <p className="text-[10px] text-gray-400 uppercase">Bank / Provider</p>
                              <p className="text-sm font-medium text-gray-700">{method.bankName}{method.branchCode ? ` (Branch: ${method.branchCode})` : ''}</p>
                            </div>
                          )}
                        </div>

                        {/* Payment Amount */}
                        <div className="mt-3 bg-indigo-600 text-white rounded-lg p-3 text-center">
                          <p className="text-xs opacity-80">Amount to Transfer</p>
                          <p className="text-xl font-extrabold">{fmtPrice(finalTotal)}</p>
                        </div>

                        {/* Screenshot Upload */}
                        <div className="mt-4">
                          <p className="text-xs font-bold text-gray-700 mb-2 flex items-center gap-1">
                            <Camera size={12} /> Upload Payment Screenshot
                          </p>
                          <input ref={fileInputRef} type="file" accept="image/*" onChange={handleScreenshotUpload}
                            className="hidden" />
                          
                          {!screenshotUploaded ? (
                            <button onClick={() => fileInputRef.current?.click()}
                              className="w-full border-2 border-dashed border-indigo-300 rounded-xl p-6 flex flex-col items-center gap-2 hover:bg-white transition-colors">
                              <Upload size={24} className="text-indigo-400" />
                              <span className="text-sm font-medium text-indigo-600">Click to upload screenshot</span>
                              <span className="text-xs text-gray-400">JPG, PNG, or WEBP</span>
                            </button>
                          ) : (
                            <div className="relative">
                              <img src={screenshot} alt="Payment screenshot" className="w-full max-h-48 object-contain rounded-xl border-2 border-green-200" />
                              <div className="absolute top-2 right-2 bg-green-500 text-white px-2 py-1 rounded-lg text-xs font-bold flex items-center gap-1">
                                <CheckCircle size={12} /> Uploaded
                              </div>
                              <button onClick={() => { setScreenshot(''); setScreenshotUploaded(false); }}
                                className="mt-2 text-xs text-red-500 hover:underline">Change Screenshot</button>
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {activeMethods.length === 0 && (
                <div className="text-center py-8 text-gray-500">
                  <CreditCard size={32} className="mx-auto mb-2 text-gray-300" />
                  <p className="text-sm">No payment methods available. Please contact store.</p>
                </div>
              )}

              <div className="flex gap-3">
                <button onClick={() => setStep(1)} className="px-6 py-3 border border-gray-200 rounded-xl font-medium text-sm hover:bg-gray-50">Back</button>
                <button onClick={() => setStep(3)} disabled={!selectedPayment || (needsScreenshot && !screenshotUploaded)}
                  className="flex-1 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-bold hover:from-indigo-700 hover:to-purple-700 transition-all flex items-center justify-center gap-2 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed">
                  <Lock size={16} /> Review Order
                </button>
              </div>

              {needsScreenshot && !screenshotUploaded && selectedPayment && (
                <p className="text-xs text-amber-600 mt-2 text-center">⚠️ Please upload payment screenshot to continue</p>
              )}
            </div>
          )}

          {/* Step 3: Review */}
          {step === 3 && (
            <div className="bg-white border border-gray-200 rounded-2xl p-5 sm:p-6 animate-fade-in">
              <h2 className="text-lg font-bold mb-4">Order Review</h2>
              
              {/* Items */}
              <div className="space-y-3 mb-6">
                {items.map(item => (
                  <div key={item.product.id} className="flex gap-3 sm:gap-4 bg-gray-50 rounded-xl p-3">
                    <img src={item.product.images[0]} alt={item.product.name} className="w-14 h-14 sm:w-16 sm:h-16 object-cover rounded-lg" />
                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm font-semibold truncate">{item.product.name}</h3>
                      <p className="text-xs text-gray-500">Qty: {item.quantity}</p>
                    </div>
                    <span className="font-bold text-sm">{fmtPrice(item.product.price * item.quantity)}</span>
                  </div>
                ))}
              </div>

              {/* Shipping Summary */}
              <div className="bg-gray-50 rounded-xl p-4 mb-4">
                <h3 className="text-sm font-bold mb-2">📦 Shipping To</h3>
                <p className="text-sm text-gray-600">{shippingForm.fullName}</p>
                <p className="text-xs text-gray-500">{shippingForm.address}, {shippingForm.city}, {shippingForm.province} {shippingForm.postalCode}</p>
                <p className="text-xs text-gray-500">{shippingForm.phone} • {shippingForm.email}</p>
              </div>

              {/* Payment Summary */}
              <div className="bg-indigo-50 rounded-xl p-4 mb-4">
                <h3 className="text-sm font-bold text-indigo-700 mb-2">💳 Payment Method</h3>
                <div className="flex items-center gap-2">
                  <span className="text-xl">{selectedMethod?.icon}</span>
                  <span className="text-sm font-semibold">{selectedMethod?.name}</span>
                </div>
                {screenshotUploaded && (
                  <div className="mt-2 flex items-center gap-2">
                    <CheckCircle size={14} className="text-green-600" />
                    <span className="text-xs text-green-600 font-medium">Payment screenshot uploaded</span>
                  </div>
                )}
              </div>

              {/* Totals */}
              <div className="border-t border-gray-100 pt-4 space-y-2">
                <div className="flex justify-between text-sm"><span className="text-gray-500">Subtotal</span><span>{fmtPrice(totalPrice)}</span></div>
                <div className="flex justify-between text-sm"><span className="text-gray-500">Shipping</span><span className={shipping === 0 ? 'text-green-600 font-medium' : ''}>{shipping === 0 ? 'Free' : fmtPrice(shipping)}</span></div>
                <div className="flex justify-between font-extrabold text-lg border-t border-gray-100 pt-2"><span>Total</span><span className="text-indigo-600">{fmtPrice(finalTotal)}</span></div>
              </div>

              <div className="flex gap-3 mt-6">
                <button onClick={() => setStep(2)} className="px-6 py-3 border border-gray-200 rounded-xl font-medium text-sm hover:bg-gray-50">Back</button>
                <button onClick={handlePlaceOrder}
                  className="flex-1 py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-xl font-bold hover:from-green-700 hover:to-emerald-700 transition-all flex items-center justify-center gap-2 shadow-lg">
                  <Lock size={16} /> Place Order — {fmtPrice(finalTotal)}
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Order Summary Sidebar */}
        <div className="bg-gray-50 rounded-2xl p-5 sm:p-6 h-fit sticky top-24">
          <h2 className="text-lg font-bold mb-4">Order Summary</h2>
          <div className="space-y-3 mb-4">
            {items.map(item => (
              <div key={item.product.id} className="flex items-center gap-3">
                <div className="relative">
                  <img src={item.product.images[0]} alt="" className="w-12 h-12 object-cover rounded-lg" />
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-indigo-600 text-white text-[10px] rounded-full flex items-center justify-center font-bold">{item.quantity}</span>
                </div>
                <span className="text-xs flex-1 truncate font-medium">{item.product.name}</span>
                <span className="text-xs font-bold">{fmtPrice(item.product.price * item.quantity)}</span>
              </div>
            ))}
          </div>
          <div className="border-t border-gray-200 pt-4 space-y-2">
            <div className="flex justify-between text-sm"><span className="text-gray-500">Subtotal</span><span>{fmtPrice(totalPrice)}</span></div>
            <div className="flex justify-between text-sm"><span className="text-gray-500">Shipping</span><span className={shipping === 0 ? 'text-green-600 font-medium' : ''}>{shipping === 0 ? 'Free' : fmtPrice(shipping)}</span></div>
            <div className="flex justify-between font-extrabold text-lg pt-2 border-t border-gray-200"><span>Total</span><span className="text-indigo-600">{fmtPrice(finalTotal)}</span></div>
          </div>
          <div className="mt-4 p-3 bg-green-50 rounded-xl text-xs text-green-700 font-medium">
            🔒 Your payment information is secure and encrypted
          </div>
        </div>
      </div>
    </div>
  );
}
