'use client';

import { useState } from 'react';
import { useCart } from '@/app/CartContext';
import ConfirmationModal from '@/components/ConfirmationModal';
import { useRouter } from 'next/navigation';

export default function CheckoutPage() {
  const { items, cartCount, discountPercent, applyPromoCode, removePromo, promoCode, clearCart } = useCart();
  const [address, setAddress] = useState('');
  const [gamerTag, setGamerTag] = useState('');
  const [promoInput, setPromoInput] = useState('');
  const [promoError, setPromoError] = useState('');
  const [orderPlaced, setOrderPlaced] = useState(false);
  const router = useRouter();

  const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const discountAmount = subtotal * discountPercent;
  const afterDiscount = subtotal - discountAmount;
  const tax = afterDiscount * 0.08;
  const delivery = 3.99;
  const total = afterDiscount + tax + delivery;

  const handleApplyPromo = () => {
    if (!promoInput.trim()) return;
    const success = applyPromoCode(promoInput);
    if (!success) setPromoError('Invalid promo code');
    else setPromoError('');
  };

  const handleRemovePromo = () => {
    removePromo();
    setPromoInput('');
    setPromoError('');
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    if (!address.trim() || !gamerTag.trim()) {
      alert('Please fill in all required fields.');
      return;
    }
    setOrderPlaced(true);
  };

  const closeModal = () => {
    clearCart();
    setOrderPlaced(false);
    router.push('/');
  };

  if (items.length === 0 && !orderPlaced) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-12 text-center">
        <h2 className="text-2xl font-bold text-cheese mb-4">Your cart is empty</h2>
        <button onClick={() => router.push('/')} className="text-tomato underline text-lg">Go to Menu</button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-black text-cheese mb-6">Checkout Terminal</h1>
      <form onSubmit={handlePlaceOrder} className="space-y-6">
        <div className="bg-zinc-900 p-6 rounded-xl border border-zinc-800">
          <h2 className="text-xl font-bold text-white mb-4">Delivery Details</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-gray-400 mb-1">Delivery Address</label>
              <input type="text" value={address} onChange={(e) => setAddress(e.target.value)} required className="w-full bg-black border border-zinc-700 rounded-lg p-3 text-white focus:border-tomato outline-none" placeholder="123 Turbo Lane, Engine City" />
            </div>
            <div>
              <label className="block text-gray-400 mb-1">Gamer Tag / Client Name</label>
              <input type="text" value={gamerTag} onChange={(e) => setGamerTag(e.target.value)} required className="w-full bg-black border border-zinc-700 rounded-lg p-3 text-white focus:border-tomato outline-none" placeholder="RacerX99" />
            </div>
          </div>
        </div>
        <div className="bg-zinc-900 p-6 rounded-xl border border-zinc-800">
          <h2 className="text-xl font-bold text-white mb-4">Promo Code</h2>
          <div className="flex items-center space-x-3">
            <input type="text" value={promoInput} onChange={(e) => setPromoInput(e.target.value)} placeholder="Enter code" className="flex-1 bg-black border border-zinc-700 rounded-lg p-3 text-white focus:border-tomato outline-none" disabled={!!promoCode} />
            {promoCode ? (
              <button type="button" onClick={handleRemovePromo} className="bg-zinc-700 text-white px-4 py-3 rounded-lg font-semibold hover:bg-zinc-600 transition">Remove</button>
            ) : (
              <button type="button" onClick={handleApplyPromo} className="bg-tomato text-white px-4 py-3 rounded-lg font-semibold hover:bg-tomato/90 transition">Apply</button>
            )}
          </div>
          {promoError && <p className="text-red-400 text-sm mt-2">{promoError}</p>}
          {promoCode && <p className="text-green-400 text-sm mt-2">Code CRUNCH20 applied – 20% off!</p>}
        </div>
        <div className="bg-zinc-900 rounded-xl p-6 border border-zinc-800">
          <h2 className="text-xl font-bold text-white mb-4">Order Summary</h2>
          <div className="space-y-2 text-gray-300">
            <div className="flex justify-between"><span>Subtotal ({cartCount} items)</span><span>${subtotal.toFixed(2)}</span></div>
            {discountPercent > 0 && <div className="flex justify-between text-green-400"><span>Discount (20%)</span><span>-${discountAmount.toFixed(2)}</span></div>}
            <div className="flex justify-between"><span>Tax (8%)</span><span>${tax.toFixed(2)}</span></div>
            <div className="flex justify-between"><span>Delivery</span><span>${delivery.toFixed(2)}</span></div>
            <div className="flex justify-between text-white font-bold text-xl border-t border-zinc-700 pt-4"><span>Total</span><span>${total.toFixed(2)}</span></div>
          </div>
        </div>
        <button type="submit" className="w-full bg-tomato hover:bg-tomato/90 text-white py-4 rounded-full font-black text-lg transition tracking-wide">⚡ PLACE ORDER ⚡</button>
      </form>
      {orderPlaced && <ConfirmationModal onClose={closeModal} />}
    </div>
  );
}