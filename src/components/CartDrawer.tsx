import React, { useState } from 'react';
import { CartItem, Currency } from '../types';
import { formatPrice } from '../utils/formatters';
import { X, Trash2, ShoppingBag, ArrowRight, Truck, Sparkles, Tag, Check } from 'lucide-react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  currency: Currency;
  onProceedCheckout: (finalSubtotal: number, discountAmount: number) => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  currency,
  onProceedCheckout,
}) => {
  if (!isOpen) return null;

  const [promoCode, setPromoCode] = useState('');
  const [appliedDiscount, setAppliedDiscount] = useState<number>(0);
  const [promoError, setPromoError] = useState('');
  const [promoSuccess, setPromoSuccess] = useState('');

  const subtotalPKR = cartItems.reduce(
    (acc, item) => acc + item.unitPricePKR * item.quantity,
    0
  );

  const freeShippingThresholdPKR = 10000;
  const progressPercent = Math.min(100, (subtotalPKR / freeShippingThresholdPKR) * 100);
  const amountNeededForFreeShippingPKR = Math.max(0, freeShippingThresholdPKR - subtotalPKR);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    setPromoError('');
    setPromoSuccess('');

    if (promoCode.trim().toUpperCase() === 'WELCOME10') {
      const discount = subtotalPKR * 0.1;
      setAppliedDiscount(discount);
      setPromoSuccess('10% VIP Discount Applied!');
    } else {
      setPromoError('Invalid coupon code. Try WELCOME10 for 10% off.');
    }
  };

  const finalTotalPKR = Math.max(0, subtotalPKR - appliedDiscount);

  return (
    <div className="fixed inset-0 z-50 overflow-hidden flex justify-end">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      ></div>

      {/* Drawer */}
      <div className="relative w-full max-w-md bg-[#F8F5FB] h-full shadow-2xl flex flex-col z-10 p-6 overflow-y-auto border-l border-[#9A69B5]/30">
        {/* Top Header */}
        <div className="flex items-center justify-between pb-4 border-b border-[#E1D4E8]">
          <div className="flex items-center space-x-2">
            <ShoppingBag className="w-5 h-5 text-[#3D1E4A]" />
            <h3 className="font-serif text-xl font-bold text-[#3D1E4A]">Your Shopping Bag</h3>
            <span className="text-xs text-[#C5A059] font-bold">({cartItems.length} items)</span>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-[#3D1E4A] hover:bg-[#EFE8F4] rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free Shipping Meter */}
        <div className="my-4 p-3 bg-white border border-[#E1D4E8] rounded-xl space-y-1.5 shadow-sm">
          <div className="flex items-center justify-between text-xs font-sans">
            <span className="flex items-center space-x-1.5 text-[#3D1E4A] font-medium">
              <Truck className="w-4 h-4 text-[#C5A059]" />
              <span>
                {amountNeededForFreeShippingPKR === 0
                  ? '🎉 You unlocked Free Express Shipping across Pakistan!'
                  : `Add ${formatPrice(amountNeededForFreeShippingPKR, currency)} more for Free Express Delivery`}
              </span>
            </span>
          </div>
          <div className="w-full bg-gray-200 h-1.5 rounded-full overflow-hidden">
            <div
              className="bg-[#C5A059] h-full transition-all duration-500"
              style={{ width: `${progressPercent}%` }}
            ></div>
          </div>
        </div>

        {/* Cart Item List */}
        {cartItems.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center space-y-4 py-12">
            <ShoppingBag className="w-12 h-12 text-[#9A69B5]/40" />
            <p className="font-serif text-xl text-[#3D1E4A]">Your Bag is Empty</p>
            <p className="text-xs text-[#594263] font-sans max-w-xs">
              Explore our Lawn 3-Piece and Stitched Kurta collections to add handcrafted luxury to your wardrobe.
            </p>
            <button
              onClick={onClose}
              className="px-6 py-3 bg-[#3D1E4A] text-white text-xs font-bold uppercase tracking-widest hover:bg-[#C5A059] hover:text-[#3D1E4A] transition-colors rounded-xl shadow-md"
            >
              Start Shopping
            </button>
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto divide-y divide-[#E1D4E8] my-2 pr-1">
            {cartItems.map((item) => (
              <div key={item.id} className="py-4 flex space-x-3 items-center">
                <img
                  src={item.product.primaryImage}
                  alt={item.product.name}
                  className="w-16 h-20 object-cover border border-[#E1D4E8] rounded-lg flex-shrink-0"
                  referrerPolicy="no-referrer"
                />

                <div className="flex-1 min-w-0 space-y-1">
                  <h4 className="font-serif text-sm font-semibold text-[#3D1E4A] truncate">
                    {item.product.name}
                  </h4>
                  <div className="text-[11px] text-[#594263] space-y-0.5">
                    <p>Size: <span className="font-bold text-[#3D1E4A]">{item.selectedSize}</span></p>
                    <p className="capitalize">
                      Style: <span className="text-[#C5A059] font-medium">{item.stitchingType}</span>
                    </p>
                  </div>

                  <p className="font-serif text-sm font-bold text-[#3D1E4A]">
                    {formatPrice(item.unitPricePKR * item.quantity, currency)}
                  </p>

                  {/* Quantity controls */}
                  <div className="flex items-center space-x-2 pt-1">
                    <div className="flex items-center border border-[#E1D4E8] bg-white rounded-md overflow-hidden">
                      <button
                        onClick={() => onUpdateQuantity(item.id, -1)}
                        className="px-2 py-0.5 text-xs text-[#3D1E4A] hover:bg-gray-100"
                      >
                        -
                      </button>
                      <span className="px-2 py-0.5 text-xs font-bold text-[#3D1E4A]">{item.quantity}</span>
                      <button
                        onClick={() => onUpdateQuantity(item.id, 1)}
                        className="px-2 py-0.5 text-xs text-[#3D1E4A] hover:bg-gray-100"
                      >
                        +
                      </button>
                    </div>

                    <button
                      onClick={() => onRemoveItem(item.id)}
                      className="p-1 text-red-700 hover:text-red-900 transition-colors"
                      title="Remove item"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Promo Code & Subtotal Footer */}
        {cartItems.length > 0 && (
          <div className="pt-4 border-t border-[#E1D4E8] space-y-4 mt-auto">
            {/* Promo Code Form */}
            <form onSubmit={handleApplyPromo} className="flex gap-2">
              <input
                type="text"
                placeholder="Promo Code (Try: WELCOME10)"
                value={promoCode}
                onChange={(e) => setPromoCode(e.target.value)}
                className="flex-1 bg-white border border-[#E1D4E8] px-3 py-2 text-xs focus:outline-none uppercase rounded-lg text-[#3D1E4A] font-medium"
              />
              <button
                type="submit"
                className="px-4 py-2 bg-[#C5A059] text-[#3D1E4A] text-xs font-bold uppercase hover:bg-[#E5C687] rounded-lg"
              >
                Apply
              </button>
            </form>
            {promoError && <p className="text-[10px] text-red-600 font-medium">{promoError}</p>}
            {promoSuccess && <p className="text-[10px] text-green-700 font-bold">{promoSuccess}</p>}

            {/* Totals */}
            <div className="space-y-1.5 text-xs text-[#594263] font-sans border-t border-[#E1D4E8] pt-3">
              <div className="flex justify-between">
                <span>Subtotal:</span>
                <span>{formatPrice(subtotalPKR, currency)}</span>
              </div>

              {appliedDiscount > 0 && (
                <div className="flex justify-between text-green-700 font-bold">
                  <span>VIP Discount (10%):</span>
                  <span>-{formatPrice(appliedDiscount, currency)}</span>
                </div>
              )}

              <div className="flex justify-between text-sm font-serif font-bold text-[#3D1E4A] pt-2 border-t border-[#9A69B5]/30">
                <span>Estimated Total:</span>
                <span className="text-base text-[#3D1E4A]">
                  {formatPrice(finalTotalPKR, currency)}
                </span>
              </div>
            </div>

            <button
              onClick={() => onProceedCheckout(subtotalPKR, appliedDiscount)}
              className="w-full py-4 bg-[#3D1E4A] text-[#F8F5FB] text-xs font-bold uppercase tracking-[0.2em] hover:bg-[#C5A059] hover:text-[#3D1E4A] transition-colors flex items-center justify-center space-x-2 shadow-xl rounded-xl"
            >
              <span>Proceed To Checkout</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
