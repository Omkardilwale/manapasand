"use client";

import { useState } from "react";
import type { Address } from "@/context/AppContext";

interface AddressModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (address: Address) => void;
  addresses: Address[];
  addAddress: (addr: Omit<Address, "id">) => void;
}

export default function AddressModal({
  isOpen,
  onClose,
  onSelect,
  addresses,
  addAddress,
}: AddressModalProps) {
  const [showAddForm, setShowAddForm] = useState(false);
  const [form, setForm] = useState({
    label: "Home",
    address: "",
    landmark: "",
    city: "",
    pincode: "",
    phone: "",
  });

  const handleSubmit = () => {
    if (!form.address || !form.city || !form.pincode || !form.phone) return;
    addAddress({
      label: form.label,
      address: form.landmark ? `${form.address}, ${form.landmark}` : form.address,
      landmark: form.landmark || undefined,
      city: form.city,
      pincode: form.pincode,
      phone: form.phone,
    });
    setForm({ label: "Home", address: "", landmark: "", city: "", pincode: "", phone: "" });
    setShowAddForm(false);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-charcoal/60 backdrop-blur-sm overflow-y-auto">
      <div className="bg-cream rounded-2xl shadow-2xl w-full max-w-lg my-4 sm:my-8 overflow-hidden min-w-0 max-h-[90dvh] flex flex-col">
        <div className="p-4 sm:p-6 overflow-y-auto flex-1 min-h-0">
          <div className="flex justify-between items-center mb-6">
            <h2 className="font-display text-2xl font-semibold text-charcoal">
              {showAddForm ? "Add New Address" : "Select Delivery Address"}
            </h2>
            <button
              onClick={() => {
                setShowAddForm(false);
                onClose();
              }}
              className="p-2 text-charcoal/70 hover:text-charcoal rounded-full hover:bg-sand"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {showAddForm ? (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-charcoal mb-1">Label</label>
                <select
                  value={form.label}
                  onChange={(e) => setForm((f) => ({ ...f, label: e.target.value }))}
                  className="w-full px-4 py-2 border border-sand rounded-lg"
                >
                  <option>Home</option>
                  <option>Work</option>
                  <option>Other</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-charcoal mb-1">Address *</label>
                <input
                  type="text"
                  value={form.address}
                  onChange={(e) => setForm((f) => ({ ...f, address: e.target.value }))}
                  placeholder="House no, building, street"
                  className="w-full px-4 py-2 border border-sand rounded-lg"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-charcoal mb-1">Landmark (optional)</label>
                <input
                  type="text"
                  value={form.landmark}
                  onChange={(e) => setForm((f) => ({ ...f, landmark: e.target.value }))}
                  placeholder="Near..."
                  className="w-full px-4 py-2 border border-sand rounded-lg"
                />
              </div>
              <div className="grid grid-cols-1 xs:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-charcoal mb-1">City *</label>
                  <input
                    type="text"
                    value={form.city}
                    onChange={(e) => setForm((f) => ({ ...f, city: e.target.value }))}
                    placeholder="City"
                    className="w-full px-4 py-2 border border-sand rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-charcoal mb-1">Pincode *</label>
                  <input
                    type="text"
                    value={form.pincode}
                    onChange={(e) => setForm((f) => ({ ...f, pincode: e.target.value }))}
                    placeholder="Pincode"
                    className="w-full px-4 py-2 border border-sand rounded-lg"
                    maxLength={6}
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-charcoal mb-1">Phone *</label>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                  placeholder="10-digit mobile"
                  className="w-full px-4 py-2 border border-sand rounded-lg"
                  maxLength={10}
                />
              </div>
              <button onClick={handleSubmit} className="w-full btn-primary">
                Save Address
              </button>
            </div>
          ) : (
            <>
              <div className="space-y-3 max-h-64 overflow-y-auto">
                {addresses.length === 0 ? (
                  <p className="text-charcoal/60 py-4">No saved addresses. Add one below.</p>
                ) : (
                  addresses.map((addr) => (
                    <button
                      key={addr.id}
                      onClick={() => {
                        onSelect(addr);
                        onClose();
                      }}
                      className="w-full text-left p-4 rounded-xl border-2 border-sand hover:border-terracotta bg-white transition-colors"
                    >
                      <div className="flex items-start gap-3">
                        <span className="flex-shrink-0 w-8 h-8 rounded-full bg-terracotta/20 text-terracotta flex items-center justify-center text-sm font-semibold">
                          {addr.label.charAt(0)}
                        </span>
                        <div>
                          <p className="font-semibold text-charcoal">{addr.label}</p>
                          <p className="text-charcoal/70 text-sm">{addr.address}</p>
                          <p className="text-charcoal/70 text-sm">{addr.city}, {addr.pincode}</p>
                        </div>
                      </div>
                    </button>
                  ))
                )}
              </div>
              <button
                onClick={() => setShowAddForm(true)}
                className="w-full mt-4 py-3 border-2 border-dashed border-terracotta text-terracotta rounded-xl font-medium hover:bg-terracotta/10 transition-colors"
              >
                + Add New Address
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
