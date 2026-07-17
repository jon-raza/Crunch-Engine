'use client';

import { useCart } from '@/app/CartContext';
import CartItem from '@/components/CartItem';
import Link from 'next/link';

export default function CartPage() {
  const { items, cartCount } = useCart();
  const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const tax = subtotal * 0.08;
  const delivery = 3.99;
  const total = subtotal + tax + delivery;

  if (items.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-12 text-center">
        <h2 className="text-2xl font-bold text-cheese mb-4">Your Cart is Empty</h2>
        <Link href="/" className="text-tomato underline text-lg">Return to Menu</Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-black text-cheese mb-6">Your Cart</h1>
      <div className="space-y-4 mb-8">
        {items.map((item) => (
          <CartItem key={item.id} item={item} />
        ))}
      </div>
      <div className="bg-zinc-900 rounded-xl p-6 border border-zinc-800">
        <div className="flex justify-between mb-2 text-gray-300"><span>Subtotal ({cartCount} items)</span><span>${subtotal.toFixed(2)}</span></div>
        <div className="flex justify-between mb-2 text-gray-300"><span>Tax (8%)</span><span>${tax.toFixed(2)}</span></div>
        <div className="flex justify-between mb-4 text-gray-300"><span>Delivery</span><span>${delivery.toFixed(2)}</span></div>
        <div className="flex justify-between text-white font-bold text-xl border-t border-zinc-700 pt-4"><span>Total</span><span>${total.toFixed(2)}</span></div>
      </div>
      <div className="mt-6 text-right">
        <Link href="/checkout" className="inline-block bg-tomato hover:bg-tomato/90 text-white px-8 py-3 rounded-full font-bold transition">Proceed to Checkout</Link>
      </div>
    </div>
  );
}