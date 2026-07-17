'use client';

import { useCart } from '@/app/CartContext';

const TrashIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="3 6 5 6 21 6" />
    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
    <line x1="10" y1="11" x2="10" y2="17" />
    <line x1="14" y1="11" x2="14" y2="17" />
  </svg>
);

const MinusIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
    <line x1="5" y1="12" x2="19" y2="12" />
  </svg>
);

const PlusIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
    <line x1="12" y1="5" x2="12" y2="19" />
    <line x1="5" y1="12" x2="19" y2="12" />
  </svg>
);

export default function CartItem({ item }) {
  const { updateQuantity, removeFromCart } = useCart();

  return (
    <div className="flex items-center justify-between bg-zinc-900 p-4 rounded-lg border border-zinc-800">
      <div className="flex items-center space-x-4">
        <span className="text-3xl">{item.emoji}</span>
        <div>
          <h4 className="text-white font-semibold">{item.name}</h4>
          <p className="text-gray-400 text-sm">${item.price.toFixed(2)} each</p>
        </div>
      </div>
      <div className="flex items-center space-x-3">
        <button
          onClick={() => updateQuantity(item.id, -1)}
          className="p-1 rounded hover:bg-zinc-800 text-gray-400"
        >
          <MinusIcon />
        </button>
        <span className="text-white font-bold w-6 text-center">{item.quantity}</span>
        <button
          onClick={() => updateQuantity(item.id, 1)}
          className="p-1 rounded hover:bg-zinc-800 text-gray-400"
        >
          <PlusIcon />
        </button>
        <button
          onClick={() => removeFromCart(item.id)}
          className="p-1 rounded hover:bg-red-900/30 text-tomato"
        >
          <TrashIcon />
        </button>
      </div>
    </div>
  );
}