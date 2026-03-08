"use client";

import { useState } from "react";
import type { MenuItem } from "@/data/menu";

interface AddToCartButtonProps {
  item: MenuItem;
  onAdd: (item: MenuItem) => void;
  className?: string;
}

export default function AddToCartButton({ item, onAdd, className = "" }: AddToCartButtonProps) {
  const [added, setAdded] = useState(false);

  const handleClick = () => {
    onAdd(item);
    setAdded(true);
    setTimeout(() => setAdded(false), 800);
  };

  return (
    <button
      onClick={handleClick}
      className={`px-4 py-2 min-h-[40px] text-sm font-medium rounded-lg transition-all duration-300 ${className} ${
        added
          ? "bg-green-600 text-white"
          : "bg-terracotta text-cream hover:bg-terracotta/90"
      }`}
    >
      {added ? "✓ Added" : "Add"}
    </button>
  );
}
