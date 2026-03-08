"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useApp } from "@/context/AppContext";
import LoginModal from "./LoginModal";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu", requiresAuth: true },
  { href: "/my-orders", label: "My Orders", requiresAuth: true },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const router = useRouter();
  const { isLoggedIn, cart, login } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [loginModalOpen, setLoginModalOpen] = useState(false);

  const handleAuthClick = (e: React.MouseEvent, href: string) => {
    if (!isLoggedIn) {
      e.preventDefault();
      setLoginModalOpen(true);
      setMobileMenuOpen(false);
    } else {
      setMobileMenuOpen(false);
    }
  };

  const handleLoginSuccess = (mobile: string) => {
    login(mobile);
    setLoginModalOpen(false);
    router.push("/menu");
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-cream/95 backdrop-blur-sm border-b border-sand/50 safe-area-inset-top">
        <nav className="max-w-7xl mx-auto px-4 xs:px-6 py-3 sm:py-4 flex items-center justify-between gap-2">
          <Link href="/" className="font-display text-xl xs:text-2xl sm:text-2xl md:text-3xl font-semibold text-charcoal tracking-tight truncate min-w-0">
            Manapasand Biryani
          </Link>

          <ul className="hidden md:flex items-center gap-6 lg:gap-8 xl:gap-10">
            {navLinks.map((link) => (
              <li key={link.href}>
                {link.requiresAuth && !isLoggedIn ? (
                  <button
                    onClick={(e) => handleAuthClick(e, link.href)}
                    className="text-charcoal/80 hover:text-terracotta transition-colors font-medium tracking-wide"
                  >
                    {link.label}
                  </button>
                ) : (
                  <Link
                    href={link.href}
                    className="text-charcoal/80 hover:text-terracotta transition-colors font-medium tracking-wide"
                  >
                    {link.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>

          <div className="hidden md:flex items-center gap-4">
            {cart.length > 0 && (
              <Link href="/checkout" className="relative px-4 py-2 bg-terracotta/10 text-terracotta rounded-lg font-medium">
                Cart ({cart.length})
              </Link>
            )}
            <Link
              href={isLoggedIn ? "/menu" : "#"}
              onClick={(e) => !isLoggedIn && (e.preventDefault(), setLoginModalOpen(true))}
              className="btn-primary text-sm"
            >
              Order Now
            </Link>
          </div>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 min-w-[44px] min-h-[44px] flex items-center justify-center text-charcoal -mr-1"
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </nav>

        {mobileMenuOpen && (
          <div className="md:hidden bg-cream border-t border-sand/50 px-6 py-4">
            <ul className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <li key={link.href}>
                  {link.requiresAuth && !isLoggedIn ? (
                    <button
                      onClick={(e) => handleAuthClick(e, link.href)}
                      className="block text-charcoal hover:text-terracotta transition-colors font-medium w-full text-left"
                    >
                      {link.label}
                    </button>
                  ) : (
                    <Link
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="block text-charcoal hover:text-terracotta transition-colors font-medium"
                    >
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
              {cart.length > 0 && (
                <li>
                  <Link href="/checkout" onClick={() => setMobileMenuOpen(false)} className="block text-terracotta font-medium">
                    Cart ({cart.length})
                  </Link>
                </li>
              )}
              <li>
                <button
                  onClick={() => {
                    if (!isLoggedIn) setLoginModalOpen(true);
                    else router.push("/menu");
                    setMobileMenuOpen(false);
                  }}
                  className="block w-full btn-primary text-center"
                >
                  Order Now
                </button>
              </li>
            </ul>
          </div>
        )}
      </header>

      <LoginModal
        isOpen={loginModalOpen}
        onClose={() => setLoginModalOpen(false)}
        onSuccess={handleLoginSuccess}
      />
    </>
  );
}
