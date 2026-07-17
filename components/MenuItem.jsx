'use client';

import { useCart } from '@/app/CartContext';
import { useState } from 'react';

export default function MenuItem({ item }) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    addToCart(item);
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };

  return (
    <div className="bg-zinc-950 rounded-xl p-4 border border-zinc-800 hover:border-tomato transition-all duration-300 flex flex-col">
      <div className="text-5xl mb-3">{item.emoji}</div>
      <h3 className="text-lg font-bold text-white mb-1">{item.name}</h3>
      <p className="text-sm text-gray-400 mb-2">{item.description}</p>
      <div className="mt-auto flex items-center justify-between">
        <span className="text-cheese font-bold text-lg">${item.price.toFixed(2)}</span>
        <button
          onClick={handleAdd}
          className="bg-tomato hover:bg-tomato/90 text-white px-4 py-1.5 rounded-full font-semibold text-sm transition"
        >
          {added ? 'Added!' : 'Add'}
        </button>
      </div>
    </div>
  );
}