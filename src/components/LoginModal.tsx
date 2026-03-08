"use client";

import { useState } from "react";

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (mobile: string) => void;
}

export default function LoginModal({ isOpen, onClose, onSuccess }: LoginModalProps) {
  const [step, setStep] = useState<"mobile" | "otp">("mobile");
  const [mobile, setMobile] = useState("");
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");

  const handleSendOtp = () => {
    const cleaned = mobile.replace(/\D/g, "");
    if (cleaned.length !== 10) {
      setError("Enter a valid 10-digit mobile number");
      return;
    }
    setError("");
    setStep("otp");
    // Demo: In real app, API would send OTP. For demo we accept 123456
  };

  const handleVerifyOtp = () => {
    if (otp.length !== 6) {
      setError("Enter 6-digit OTP");
      return;
    }
    // Demo: Accept any 6 digits. Real app would verify with backend
    setError("");
    onSuccess(mobile);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-charcoal/60 backdrop-blur-sm overflow-y-auto">
      <div className="bg-cream rounded-2xl shadow-2xl w-full max-w-md my-auto overflow-hidden min-w-0">
        <div className="p-4 sm:p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="font-display text-xl sm:text-2xl font-semibold text-charcoal">
              {step === "mobile" ? "Enter Mobile Number" : "Verify OTP"}
            </h2>
<button
                onClick={onClose}
                className="p-2 min-w-[44px] min-h-[44px] flex items-center justify-center text-charcoal/70 hover:text-charcoal rounded-full hover:bg-sand"
              >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {step === "mobile" ? (
            <>
              <p className="text-charcoal/70 mb-4">
                We&apos;ll send you a one-time password to verify your number
              </p>
              <input
                type="tel"
                value={mobile}
                onChange={(e) => setMobile(e.target.value.replace(/\D/g, "").slice(0, 10))}
                placeholder="10-digit mobile number"
                className="w-full px-4 py-3 border border-sand rounded-lg focus:outline-none focus:ring-2 focus:ring-terracotta"
                maxLength={10}
              />
              {error && <p className="text-red-600 text-sm mt-2">{error}</p>}
              <button
                onClick={handleSendOtp}
                className="w-full mt-4 btn-primary"
              >
                Send OTP
              </button>
            </>
          ) : (
            <>
              <p className="text-charcoal/70 mb-4">
                OTP sent to +91 {mobile}
                <button
                  onClick={() => setStep("mobile")}
                  className="ml-2 text-terracotta underline"
                >
                  Change
                </button>
              </p>
              <input
                type="text"
                inputMode="numeric"
                value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))}
                placeholder="Enter 6-digit OTP"
                className="w-full px-4 py-3 border border-sand rounded-lg focus:outline-none focus:ring-2 focus:ring-terracotta text-center text-xl tracking-[0.5em]"
                maxLength={6}
              />
              {error && <p className="text-red-600 text-sm mt-2">{error}</p>}
              <p className="text-charcoal/50 text-xs mt-2">Demo: OTP 123456 works</p>
              <button
                onClick={handleVerifyOtp}
                className="w-full mt-4 btn-primary"
              >
                Verify & Continue
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
