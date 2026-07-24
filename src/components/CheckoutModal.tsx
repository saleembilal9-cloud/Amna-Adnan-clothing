import React, { useState } from 'react';
import { CartItem, Currency, CheckoutFormData } from '../types';
import { formatPrice } from '../utils/formatters';
import { X, Check, ShieldCheck, Truck, CreditCard, Smartphone, Banknote, MessageCircle } from 'lucide-react';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  subtotalPKR: number;
  discountPKR: number;
  currency: Currency;
  onOrderComplete: () => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  cartItems,
  subtotalPKR,
  discountPKR,
  currency,
  onOrderComplete,
}) => {
  if (!isOpen) return null;

  const [step, setStep] = useState<'form' | 'success'>('form');
  const [orderNumber, setOrderNumber] = useState('');

  const [formData, setFormData] = useState<CheckoutFormData>({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: 'Lahore',
    postalCode: '54000',
    country: 'Pakistan',
    paymentMethod: 'cod',
    notes: '',
  });

  const grandTotalPKR = Math.max(0, subtotalPKR - discountPKR);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const generatedOrderNum = `AA-ORD-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderNumber(generatedOrderNum);
    setStep('success');
  };

  const handleFinish = () => {
    onOrderComplete();
    onClose();
  };

  const pakistaniCities = [
    'Lahore',
    'Karachi',
    'Islamabad',
    'Rawalpindi',
    'Faisalabad',
    'Multan',
    'Peshawar',
    'Quetta',
    'Sialkot',
    'Gujranwala',
    'Hyderabad',
    'International Order (DHL Express)',
  ];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="relative bg-[#FDFBF7] w-full max-w-3xl border border-[#C5A059]/40 shadow-2xl overflow-hidden animate-fadeIn my-8 p-6 sm:p-8">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 bg-[#FAF0F2] text-[#4A1224] hover:bg-[#4A1224] hover:text-white transition-colors rounded-full"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {step === 'form' ? (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="border-b border-[#FAF0F2] pb-4">
              <span className="text-[10px] font-sans font-bold uppercase tracking-[0.25em] text-[#C5A059]">
                EXPRESS CHECKOUT
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#4A1224]">
                Complete Your Amna Adnan Lawn Order
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Shipping Information Form */}
              <div className="space-y-4">
                <h4 className="font-serif text-lg font-bold text-[#4A1224] border-b pb-1">
                  1. Delivery Address
                </h4>

                <div>
                  <label className="text-xs font-bold uppercase text-[#4A1224] block mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    placeholder="e.g. Ayesha Khan"
                    className="w-full bg-white border border-gray-300 p-2 text-xs focus:border-[#C5A059] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="text-xs font-bold uppercase text-[#4A1224] block mb-1">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="ayesha@example.com"
                      className="w-full bg-white border border-gray-300 p-2 text-xs focus:border-[#C5A059] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold uppercase text-[#4A1224] block mb-1">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+92 300 1234567"
                      className="w-full bg-white border border-gray-300 p-2 text-xs focus:border-[#C5A059] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold uppercase text-[#4A1224] block mb-1">
                    Street Address & House No. *
                  </label>
                  <textarea
                    required
                    rows={2}
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    placeholder="House No, Street, Sector / Block, Area..."
                    className="w-full bg-white border border-gray-300 p-2 text-xs focus:border-[#C5A059] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="text-xs font-bold uppercase text-[#4A1224] block mb-1">
                      City *
                    </label>
                    <select
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      className="w-full bg-white border border-gray-300 p-2 text-xs focus:border-[#C5A059] focus:outline-none"
                    >
                      {pakistaniCities.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-bold uppercase text-[#4A1224] block mb-1">
                      Country
                    </label>
                    <input
                      type="text"
                      disabled
                      value={formData.country}
                      className="w-full bg-gray-100 border border-gray-200 p-2 text-xs text-gray-500"
                    />
                  </div>
                </div>
              </div>

              {/* Payment Method & Summary */}
              <div className="space-y-4">
                <h4 className="font-serif text-lg font-bold text-[#4A1224] border-b pb-1">
                  2. Payment Selection
                </h4>

                <div className="space-y-2">
                  <label
                    onClick={() => setFormData({ ...formData, paymentMethod: 'cod' })}
                    className={`flex items-center space-x-3 p-3 border cursor-pointer transition-all ${
                      formData.paymentMethod === 'cod'
                        ? 'bg-[#4A1224] text-white border-[#4A1224]'
                        : 'bg-white text-[#2C2421] border-gray-200'
                    }`}
                  >
                    <Banknote className="w-5 h-5 text-[#C5A059]" />
                    <div className="text-xs">
                      <p className="font-bold uppercase">Cash on Delivery (COD)</p>
                      <p className="text-[10px] opacity-80">Pay upon parcel delivery across Pakistan</p>
                    </div>
                  </label>

                  <label
                    onClick={() => setFormData({ ...formData, paymentMethod: 'card' })}
                    className={`flex items-center space-x-3 p-3 border cursor-pointer transition-all ${
                      formData.paymentMethod === 'card'
                        ? 'bg-[#4A1224] text-white border-[#4A1224]'
                        : 'bg-white text-[#2C2421] border-gray-200'
                    }`}
                  >
                    <CreditCard className="w-5 h-5 text-[#C5A059]" />
                    <div className="text-xs">
                      <p className="font-bold uppercase">Credit / Debit Card</p>
                      <p className="text-[10px] opacity-80">Visa & Mastercard International</p>
                    </div>
                  </label>

                  <label
                    onClick={() => setFormData({ ...formData, paymentMethod: 'jazzcash' })}
                    className={`flex items-center space-x-3 p-3 border cursor-pointer transition-all ${
                      formData.paymentMethod === 'jazzcash'
                        ? 'bg-[#4A1224] text-white border-[#4A1224]'
                        : 'bg-white text-[#2C2421] border-gray-200'
                    }`}
                  >
                    <Smartphone className="w-5 h-5 text-[#C5A059]" />
                    <div className="text-xs">
                      <p className="font-bold uppercase">JazzCash / EasyPaisa</p>
                      <p className="text-[10px] opacity-80">Direct mobile wallet transfer</p>
                    </div>
                  </label>
                </div>

                {/* Order Summary box */}
                <div className="bg-[#FAF0F2] p-4 border border-[#C5A059]/30 space-y-2 text-xs">
                  <span className="font-bold uppercase text-[#4A1224] block">Order Summary</span>
                  <div className="flex justify-between text-gray-700">
                    <span>Items Total ({cartItems.length}):</span>
                    <span>{formatPrice(subtotalPKR, currency)}</span>
                  </div>
                  {discountPKR > 0 && (
                    <div className="flex justify-between text-green-700 font-bold">
                      <span>VIP Discount:</span>
                      <span>-{formatPrice(discountPKR, currency)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-gray-700">
                    <span>Express Shipping:</span>
                    <span className="text-green-700 font-bold">FREE</span>
                  </div>
                  <div className="flex justify-between font-serif font-bold text-sm text-[#4A1224] border-t border-[#C5A059]/30 pt-2">
                    <span>Final Amount:</span>
                    <span>{formatPrice(grandTotalPKR, currency)}</span>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-[#4A1224] text-[#FDFBF7] text-xs font-bold uppercase tracking-[0.2em] hover:bg-[#C5A059] hover:text-[#4A1224] transition-colors shadow-xl"
                >
                  Place Lawn Order Now
                </button>
              </div>
            </div>
          </form>
        ) : (
          /* Success Screen */
          <div className="text-center py-8 space-y-6 animate-fadeIn">
            <div className="w-16 h-16 bg-green-100 text-green-800 rounded-full flex items-center justify-center mx-auto border-2 border-green-600">
              <Check className="w-8 h-8 text-green-700" />
            </div>

            <div className="space-y-2">
              <span className="text-[10px] font-sans font-bold uppercase tracking-[0.3em] text-[#C5A059]">
                ORDER CONFIRMED
              </span>
              <h2 className="font-serif text-3xl font-bold text-[#4A1224]">
                Thank You, {formData.fullName}!
              </h2>
              <p className="text-xs text-[#2C2421]/70 max-w-md mx-auto">
                Your order <strong className="text-[#4A1224]">{orderNumber}</strong> has been received by our Lahore Atelier team. An confirmation SMS & Email has been dispatched.
              </p>
            </div>

            <div className="bg-[#FAF0F2] p-4 max-w-md mx-auto border border-[#C5A059]/40 text-left text-xs space-y-2">
              <p><strong className="text-[#4A1224]">Order Reference:</strong> {orderNumber}</p>
              <p><strong className="text-[#4A1224]">Shipping To:</strong> {formData.address}, {formData.city}</p>
              <p><strong className="text-[#4A1224]">Payment Mode:</strong> {formData.paymentMethod.toUpperCase()}</p>
              <p><strong className="text-[#4A1224]">Total Amount:</strong> {formatPrice(grandTotalPKR, currency)}</p>
            </div>

            <div className="pt-4 flex flex-col sm:flex-row justify-center gap-3">
              <a
                href={`https://wa.me/923008492026?text=Hi%20Amna%20Adnan%20Team!%20I%20placed%20Order%20${orderNumber}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center px-6 py-3 bg-green-700 text-white text-xs font-bold uppercase tracking-wider hover:bg-green-800 transition-colors gap-2"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Track via WhatsApp</span>
              </a>

              <button
                onClick={handleFinish}
                className="px-6 py-3 bg-[#4A1224] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#C5A059] hover:text-[#4A1224] transition-colors"
              >
                Continue Shopping
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
