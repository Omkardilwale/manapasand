"use client";

import { useState, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import LoginModal from "@/components/LoginModal";
import { menuItems, menuCategories, type FoodType } from "@/data/menu";
import { useApp } from "@/context/AppContext";

export default function MenuPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const catFromUrl = searchParams.get("cat");
  const { isLoggedIn, login, addToCart, cart } = useApp();
  const [filter, setFilter] = useState<FoodType | "all">("all");
  const [categoryFilter, setCategoryFilter] = useState<string>("all");
  const [showLoginModal, setShowLoginModal] = useState(false);

  useEffect(() => {
    if (!isLoggedIn) {
      setShowLoginModal(true);
    }
  }, [isLoggedIn]);

  useEffect(() => {
    if (catFromUrl) {
      const match = menuCategories.find((c) => c.toLowerCase() === catFromUrl.toLowerCase());
      if (match) setCategoryFilter(match);
    }
  }, [catFromUrl]);

  const handleLoginSuccess = (mobile: string) => {
    login(mobile);
    setShowLoginModal(false);
  };

  const filteredItems = menuItems.filter((item) => {
    const typeMatch = filter === "all" || item.type === filter;
    const categoryMatch = categoryFilter === "all" || item.category === categoryFilter;
    return typeMatch && categoryMatch;
  });

  const groupedByCategory = menuCategories.reduce(
    (acc, cat) => {
      acc[cat] = filteredItems.filter((item) => item.category === cat);
      return acc;
    },
    {} as Record<string, typeof filteredItems>
  );

  return (
    <>
      <Header />
      <main>
        <section className="pt-24 xs:pt-28 sm:pt-32 pb-8 sm:pb-12 px-4 xs:px-6 bg-sand/30">
          <div className="max-w-7xl mx-auto text-center">
            <p className="font-display text-terracotta text-sm xs:text-base sm:text-lg tracking-widest uppercase mb-3 sm:mb-4">
              Our Menu
            </p>
            <h1 className="font-display text-3xl xs:text-4xl sm:text-5xl md:text-6xl font-semibold text-charcoal mb-4 sm:mb-6">
              Manapasand Biryani House
            </h1>
            <p className="text-charcoal/80 text-base sm:text-lg md:text-xl max-w-2xl mx-auto mb-6 sm:mb-10 px-1">
              Authentic flavors, crafted with love. Explore our full menu.
            </p>

            {/* Veg / Non-Veg Filter */}
            <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-6 sm:mb-8">
              {(["all", "veg", "nonveg"] as const).map((option) => (
                <button
                  key={option}
                  onClick={() => setFilter(option)}
                  className={`px-4 sm:px-6 py-2.5 min-h-[44px] flex items-center rounded-full font-medium transition-all ${
                    filter === option
                      ? "bg-terracotta text-cream"
                      : "bg-sand/70 text-charcoal hover:bg-sand"
                  }`}
                >
                  {option === "all" ? "All" : option === "veg" ? "🟢 Veg" : "🔴 Non-Veg"}
                </button>
              ))}
            </div>

            {/* Category Filter */}
            <div className="flex flex-wrap justify-center gap-2 max-w-2xl mx-auto">
              <button
                onClick={() => setCategoryFilter("all")}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  categoryFilter === "all"
                    ? "bg-charcoal text-cream"
                    : "bg-white/80 text-charcoal hover:bg-sand"
                }`}
              >
                All
              </button>
              {menuCategories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategoryFilter(cat)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    categoryFilter === cat
                      ? "bg-charcoal text-cream"
                      : "bg-white/80 text-charcoal hover:bg-sand"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="section-padding">
          <div className="max-w-7xl mx-auto px-4 xs:px-6">
            {Object.entries(groupedByCategory).map(
              ([category, items]) =>
                items.length > 0 && (
                  <div key={category} className="mb-16">
                    <h2 className="font-display text-3xl font-semibold text-charcoal mb-8 pb-2 border-b-2 border-terracotta/30">
                      {category}
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                      {items.map((item) => (
                        <div
                          key={item.id}
                          className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-shadow"
                        >
                          <div className="flex">
                            <div className="flex-1 min-w-0 p-4 sm:p-5">
                              <div className="flex items-start gap-2">
                                <span
                                  className={`w-4 h-4 rounded-full flex-shrink-0 mt-0.5 ${
                                    item.type === "veg" ? "bg-green-600" : "bg-red-600"
                                  }`}
                                  title={item.type === "veg" ? "Veg" : "Non-Veg"}
                                />
                                <div>
                                  <h3 className="font-display text-lg sm:text-xl font-semibold text-charcoal truncate">
                                    {item.name}
                                  </h3>
                                  <p className="text-charcoal/70 text-sm mt-1 line-clamp-2">
                                    {item.description}
                                  </p>
                                  <div className="flex items-center justify-between mt-3">
                                    <p className="text-terracotta font-semibold">
                                      ₹{item.price}
                                    </p>
                                    <button
                                      onClick={() => addToCart(item)}
                                      className="px-4 py-2 min-h-[40px] bg-terracotta text-cream text-sm font-medium rounded-lg hover:bg-terracotta/90 transition-colors"
                                    >
                                      Add
                                    </button>
                                  </div>
                                </div>
                              </div>
                            </div>
                            {item.image && (
                              <div className="w-20 h-20 xs:w-24 xs:h-24 sm:w-28 sm:h-28 flex-shrink-0 bg-sand/50">
                                <div
                                  className="w-full h-full bg-cover bg-center"
                                  style={{ backgroundImage: `url('${item.image}')` }}
                                />
                              </div>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )
            )}

            {filteredItems.length === 0 && (
              <p className="text-center text-charcoal/60 py-12">
                No items match your filters. Try a different combination.
              </p>
            )}
          </div>
        </section>

        {/* Floating Cart Button */}
        {cart.length > 0 && (
          <Link
            href="/checkout"
            className="fixed z-40 flex items-center gap-2 px-4 sm:px-6 py-3 min-h-[48px] bg-terracotta text-cream rounded-full shadow-lg font-semibold hover:bg-terracotta/90 transition-colors"
            style={{ bottom: "calc(1rem + env(safe-area-inset-bottom, 0px))", right: "calc(1rem + env(safe-area-inset-right, 0px))" }}
          >
            <span>Cart ({cart.length})</span>
            <span>→</span>
          </Link>
        )}
      </main>
      <Footer />

      <LoginModal
        isOpen={showLoginModal}
        onClose={() => router.push("/")}
        onSuccess={handleLoginSuccess}
      />
    </>
  );
}
