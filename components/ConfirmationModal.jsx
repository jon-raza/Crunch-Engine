'use client';

import { useEffect, useState } from 'react';

export default function ConfirmationModal({ onClose }) {
  const [timeLeft, setTimeLeft] = useState(30 * 60);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const formatted = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-90">
      <div className="bg-zinc-950 border-2 border-tomato rounded-2xl p-8 max-w-md w-full text-center shadow-2xl">
        <div className="text-6xl mb-4">🏁</div>
        <h2 className="text-3xl font-black text-cheese mb-2">ORDER SECURED</h2>
        <h3 className="text-tomato text-xl font-bold mb-6">KITCHEN INITIALIZED</h3>
        <p className="text-gray-300 mb-4">Your food is being engineered at full throttle.</p>
        <div className="text-5xl font-mono text-white bg-black rounded-lg py-4 px-2 border border-cheese">
          {formatted}
        </div>
        <p className="text-sm text-gray-500 mt-2">estimated delivery ETA</p>
        <button
          onClick={onClose}
          className="mt-8 bg-cheese text-black font-bold px-6 py-2 rounded-full hover:bg-yellow-400 transition"
        >
          Track Order (Close)
        </button>
      </div>
    </div>
  );
}