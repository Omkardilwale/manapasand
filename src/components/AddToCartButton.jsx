"use client";

import { useState } from "react";

export default function AddToCartButton({ item, onAdd, className = "" }) {
  const [added, setAdded] = useState(false);

  const handleClick = () => {
    onAdd(item);
    setAdded(true);
    setTimeout(() => setAdded(false), 800);
  };

  return (
    <button
      onClick={handleClick}
      className={`px-4 py-2 min-h-[40px] text-sm font-medium rounded-xl transition-all duration-300 ${className} ${
        added ? "bg-green-600 text-white scale-105" : "bg-terracotta text-cream hover:bg-terracotta/90 hover:scale-105 active:scale-95"
      }`}
    >
      {added ? "✓ Added" : "Add"}
    </button>
  );
}
