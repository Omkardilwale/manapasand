"use client";

import { Suspense } from "react";
import MenuPageContent from "./MenuPageContent";

export default function MenuPage() {
  return (
    <Suspense fallback={<div className="p-10 text-center">Loading menu...</div>}>
      <MenuPageContent />
    </Suspense>
  );
}
