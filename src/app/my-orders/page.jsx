"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useApp } from "@/context/AppContext";

function formatDate(isoString) {
  const d = new Date(isoString);
  return d.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function MyOrdersPage() {
  const router = useRouter();
  const { isLoggedIn, orders } = useApp();

  useEffect(() => {
    if (!isLoggedIn) {
      router.replace("/");
      return;
    }
  }, [isLoggedIn, router]);

  return (
    <>
      <Header />
      <main className="pt-24 xs:pt-28 sm:pt-28 pb-12 sm:pb-16">
        <div className="max-w-3xl mx-auto px-4 xs:px-6">
          <h1 className="font-display text-2xl sm:text-3xl font-semibold text-charcoal mb-6 sm:mb-8">My Orders</h1>

          {orders.length === 0 ? (
            <div className="text-center py-16 bg-sand/20 rounded-2xl shadow-card">
              <p className="text-charcoal/70 text-lg mb-4">No orders yet</p>
              <Link href="/menu" className="btn-primary">
                Order Now
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {orders.map((order) => (
                <div
                  key={order.id}
                  className="bg-white rounded-2xl shadow-card p-4 sm:p-6 border border-sand/30 hover:shadow-card-hover transition-shadow duration-300"
                >
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <p className="font-display text-lg font-semibold text-charcoal mb-1">
                        Order #{order.id.replace("ORD", "")}
                      </p>
                      <p className="text-charcoal/60 text-sm">{formatDate(order.placedAt)}</p>
                    </div>
                    <span className="px-3 py-1 bg-green-100 text-green-700 text-sm font-medium rounded-full">
                      Delivered
                    </span>
                  </div>
                  <div className="space-y-1 mb-4">
                    {order.items.map((item, idx) => (
                      <div key={idx} className="flex justify-between text-charcoal/80">
                        <span>{item.name} × {item.quantity}</span>
                        <span>₹{item.price * item.quantity}</span>
                      </div>
                    ))}
                  </div>
                  <div className="flex justify-between items-center pt-3 border-t border-sand/50">
                    <p className="text-charcoal/60 text-sm truncate max-w-[55%] sm:max-w-[70%]">
                      {order.address?.label} • {order.address?.address}
                    </p>
                    <p className="font-semibold text-charcoal">₹{order.total}</p>
                  </div>
                </div>
              ))}
            </div>
          )}

          <Link href="/menu" className="inline-block mt-8 text-terracotta font-medium">
            ← Back to Menu
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
