"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AddressModal from "@/components/AddressModal";
import PaymentModal from "@/components/PaymentModal";
import LoginModal from "@/components/LoginModal";
import { useApp } from "@/context/AppContext";

export default function CheckoutPage() {
  const router = useRouter();
  const { isLoggedIn, cart, cartTotal, updateQuantity, placeOrder, addresses, addAddress, login } = useApp();
  const [selectedAddress, setSelectedAddress] = useState<typeof addresses[0] | null>(null);
  const [showAddressModal, setShowAddressModal] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);

  useEffect(() => {
    if (cart.length === 0) {
      router.replace("/");
    }
  }, [cart.length, router]);

  useEffect(() => {
    if (!isLoggedIn && cart.length > 0) {
      setShowLoginModal(true);
    }
  }, [isLoggedIn, cart.length]);

  useEffect(() => {
    if (addresses.length > 0 && !selectedAddress) {
      setSelectedAddress(addresses[0]);
    }
  }, [addresses, selectedAddress]);

  const handlePlaceOrder = () => {
    if (!selectedAddress) {
      setShowAddressModal(true);
      return;
    }
    setShowPaymentModal(true);
  };

  const handlePaymentSuccess = () => {
    if (selectedAddress) {
      placeOrder(selectedAddress);
      setShowPaymentModal(false);
      router.push("/my-orders");
    }
  };

  if (cart.length === 0) return null;

  return (
    <>
      <Header />
      <main className="pt-24 xs:pt-28 sm:pt-28 pb-12 sm:pb-16">
        <div className="max-w-3xl mx-auto px-4 xs:px-6">
          <h1 className="font-display text-2xl sm:text-3xl font-semibold text-charcoal mb-6 sm:mb-8">Checkout</h1>

          {/* Address Section */}
          <div className="bg-white rounded-xl shadow-md p-6 mb-6">
            <h2 className="font-display text-xl font-semibold text-charcoal mb-4">Delivery Address</h2>
            {selectedAddress ? (
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-medium text-charcoal">{selectedAddress.label}</p>
                  <p className="text-charcoal/70 text-sm">{selectedAddress.address}</p>
                  <p className="text-charcoal/70 text-sm">{selectedAddress.city}, {selectedAddress.pincode}</p>
                </div>
                <button
                  onClick={() => setShowAddressModal(true)}
                  className="text-terracotta font-medium text-sm"
                >
                  Change
                </button>
              </div>
            ) : (
              <button
                onClick={() => setShowAddressModal(true)}
                className="w-full py-4 border-2 border-dashed border-terracotta text-terracotta rounded-xl font-medium"
              >
                + Add Delivery Address
              </button>
            )}
          </div>

          {/* Order Items */}
          <div className="bg-white rounded-xl shadow-md p-6 mb-6">
            <h2 className="font-display text-xl font-semibold text-charcoal mb-4">Order Summary</h2>
            <div className="space-y-4">
              {cart.map((item) => (
                <div key={item.id} className="flex justify-between items-center py-2 border-b border-sand/50 last:border-0">
                  <div>
                    <p className="font-medium text-charcoal">{item.name}</p>
                    <p className="text-charcoal/60 text-sm">₹{item.price} × {item.quantity}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="w-9 h-9 min-w-[36px] rounded-full bg-sand flex items-center justify-center"
                    >
                      −
                    </button>
                    <span className="w-8 text-center">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="w-9 h-9 min-w-[36px] rounded-full bg-sand flex items-center justify-center"
                    >
                      +
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Total & Place Order */}
          <div className="bg-sand/30 rounded-xl p-6 mb-6">
            <div className="flex justify-between text-lg font-semibold text-charcoal mb-4">
              <span>Total</span>
              <span>₹{cartTotal}</span>
            </div>
            <button
              onClick={handlePlaceOrder}
              className="w-full btn-primary py-4"
            >
              Place Order
            </button>
          </div>

          <Link href="/menu" className="text-terracotta font-medium">← Back to Menu</Link>
        </div>
      </main>
      <Footer />

      <AddressModal
        isOpen={showAddressModal}
        onClose={() => setShowAddressModal(false)}
        onSelect={setSelectedAddress}
        addresses={addresses}
        addAddress={addAddress}
      />

      <PaymentModal
        isOpen={showPaymentModal}
        amount={cartTotal}
        onSuccess={handlePaymentSuccess}
      />

      <LoginModal
        isOpen={showLoginModal}
        onClose={() => router.replace("/")}
        onSuccess={(mobile) => {
          login(mobile);
          setShowLoginModal(false);
        }}
      />
    </>
  );
}
