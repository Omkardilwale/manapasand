"use client";

import { useState } from "react";

interface PaymentModalProps {
  isOpen: boolean;
  amount: number;
  onSuccess: () => void;
}

export default function PaymentModal({ isOpen, amount, onSuccess }: PaymentModalProps) {
  const [step, setStep] = useState<"pay" | "success">("pay");

  const handlePay = () => {
    setStep("success");
    setTimeout(() => {
      onSuccess();
    }, 1500);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-charcoal/60 backdrop-blur-sm overflow-y-auto">
      <div className="bg-cream rounded-2xl shadow-2xl w-full max-w-md overflow-hidden min-w-0 my-auto">
        <div className="p-4 sm:p-6 md:p-8">
          {step === "pay" ? (
            <>
              <h2 className="font-display text-2xl font-semibold text-charcoal mb-2">Payment</h2>
              <p className="text-charcoal/70 mb-6">Complete your payment to place the order</p>
              <div className="flex justify-between items-center mb-6 p-4 bg-sand/50 rounded-xl">
                <span className="font-medium text-charcoal">Amount to pay</span>
                <span className="font-display text-2xl font-semibold text-terracotta">₹{amount}</span>
              </div>
              <button onClick={handlePay} className="w-full btn-primary py-4">
                Pay Now
              </button>
            </>
          ) : (
            <div className="text-center py-4">
              <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h2 className="font-display text-2xl font-semibold text-charcoal mb-2">Payment Successful!</h2>
              <p className="text-charcoal/70">Redirecting to order confirmation...</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
