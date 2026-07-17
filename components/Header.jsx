'use client';

import Link from 'next/link';
import { useCart } from '@/app/CartContext';

export default function Header() {
  const { cartCount } = useCart();

  return (
    <header className="sticky top-0 z-50 bg-zinc-950 border-b border-tomato shadow-lg">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link href="/" className="flex items-center space-x-2 text-cheese text-2xl font-extrabold tracking-tight">
          <span className="text-tomato">⚡</span>
          <span>CRUNCH ENGINE</span>
        </Link>
        <nav className="flex items-center space-x-6">
          <Link href="/" className="text-gray-300 hover:text-cheese transition font-medium">
            Menu
          </Link>
          <Link href="/cart" className="text-gray-300 hover:text-cheese transition font-medium relative">
            Cart
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-4 inline-flex items-center justify-center w-5 h-5 text-xs font-bold text-white bg-tomato rounded-full">
                {cartCount}
              </span>
            )}
          </Link>
          <Link href="/checkout" className="text-gray-300 hover:text-cheese transition font-medium">
            Checkout
          </Link>
        </nav>
      </div>
    </header>
  );
}