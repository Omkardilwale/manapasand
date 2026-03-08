"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useApp } from "@/context/AppContext";

// Simulated rider locations (path from restaurant to customer)
const RIDER_LOCATIONS = [
  { label: "Preparing your order", progress: 5 },
  { label: "Order picked up", progress: 20 },
  { label: "Rider on the way", progress: 50 },
  { label: "Rider nearby", progress: 80 },
  { label: "Delivered", progress: 100 },
];

export default function OrderSuccessPage() {
  const router = useRouter();
  const { currentOrder } = useApp();
  const [etaMinutes, setEtaMinutes] = useState(0);
  const [riderStep, setRiderStep] = useState(0);

  useEffect(() => {
    if (!currentOrder) {
      router.replace("/menu");
      return;
    }
    setEtaMinutes(currentOrder.etaMinutes);
  }, [currentOrder, router]);

  // Demo: countdown every 2 sec (1 min in real time)
  useEffect(() => {
    if (!currentOrder) return;
    const timer = setInterval(() => {
      setEtaMinutes((m) => {
        if (m <= 0) {
          setRiderStep(4);
          return 0;
        }
        const next = m - 1;
        if (next <= 3) setRiderStep(4);
        else if (next <= 10) setRiderStep(3);
        else if (next <= 18) setRiderStep(2);
        else if (next <= 24) setRiderStep(1);
        return next;
      });
    }, 2000);
    return () => clearInterval(timer);
  }, [currentOrder]);

  if (!currentOrder) return null;

  const progress = RIDER_LOCATIONS[riderStep]?.progress ?? 0;

  return (
    <>
      <Header />
      <main className="pt-24 xs:pt-28 sm:pt-28 pb-12 sm:pb-16 min-h-screen">
        <div className="max-w-2xl mx-auto px-4 xs:px-6">
          {/* Success Message */}
          <div className="text-center mb-12">
            <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
              <svg className="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h1 className="font-display text-2xl xs:text-3xl sm:text-4xl font-semibold text-charcoal mb-2">Order Successful!</h1>
            <p className="text-charcoal/70">Order ID: {currentOrder.id}</p>
          </div>

          {/* Rider Location & Time */}
          <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
            <h2 className="font-display text-xl font-semibold text-charcoal mb-4">Track Your Order</h2>

            {/* Rider status */}
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 rounded-full bg-terracotta/20 flex items-center justify-center">
                <svg className="w-7 h-7 text-terracotta" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 01-1 1h-1m-4-1a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 01-1 1m-4-1a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 01-1 1" />
                </svg>
              </div>
              <div>
                <p className="font-semibold text-charcoal">{RIDER_LOCATIONS[riderStep]?.label ?? "Preparing"}</p>
                <p className="text-charcoal/60 text-sm">{currentOrder.address.label} • {currentOrder.address.address}</p>
              </div>
            </div>

            {/* Progress bar */}
            <div className="mb-6">
              <div className="h-2 bg-sand rounded-full overflow-hidden">
                <div
                  className="h-full bg-terracotta transition-all duration-500"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            {/* Time remaining */}
            <div className="flex items-center justify-between p-4 bg-sand/30 rounded-xl">
              <div>
                <p className="text-charcoal/60 text-sm">Estimated delivery</p>
                <p className="font-display text-2xl font-semibold text-charcoal">
                  {etaMinutes > 0 ? `${etaMinutes} min` : "Arriving now!"}
                </p>
              </div>
              <div className="text-right text-charcoal/60 text-sm">
                <p>Order total</p>
                <p className="font-semibold text-charcoal">₹{currentOrder.total}</p>
              </div>
            </div>
          </div>

          {/* Order summary */}
          <div className="bg-sand/20 rounded-xl p-6 mb-8">
            <h3 className="font-display text-lg font-semibold text-charcoal mb-4">Order Summary</h3>
            {currentOrder.items.map((item) => (
              <div key={item.id} className="flex justify-between py-2 text-charcoal/80">
                <span>{item.name} × {item.quantity}</span>
                <span>₹{item.price * item.quantity}</span>
              </div>
            ))}
            <div className="flex justify-between font-semibold text-charcoal pt-2 border-t border-sand mt-2">
              <span>Total</span>
              <span>₹{currentOrder.total}</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
            <Link href="/menu" className="flex-1 btn-primary text-center py-4 block">
              Order Again
            </Link>
            <Link href="/my-orders" className="flex-1 btn-outline text-center py-4 block">
              My Orders
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
