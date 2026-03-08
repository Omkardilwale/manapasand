"use client";

import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AddToCartButton from "@/components/AddToCartButton";
import { menuItems, menuCategories } from "@/data/menu";
import { useApp } from "@/context/AppContext";

export default function Home() {
  const { addToCart, cart } = useApp();
  const biryaniItems = menuItems.filter((i) => i.category === "Biryani").slice(0, 4);
  const starterItems = menuItems.filter((i) => i.category === "Starters").slice(0, 4);
  const dessertItems = menuItems.filter((i) => i.category === "Desserts").slice(0, 3);

  return (
    <>
      <Header />
      <main>
        {/* Hero Section */}
        <section className="relative min-h-[100dvh] min-h-screen flex items-center justify-center overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage: "url('https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=1920&q=80')",
            }}
          />
          <div className="absolute inset-0 bg-charcoal/60" />
          <div className="relative z-10 text-center px-4 xs:px-6 sm:px-8 max-w-4xl mx-auto w-full">
            <p className="font-display text-sand text-sm xs:text-base sm:text-lg md:text-xl tracking-[0.2em] sm:tracking-[0.3em] uppercase mb-3 sm:mb-4">
              Welcome to
            </p>
            <h1 className="font-display text-3xl xs:text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-semibold text-cream mb-4 sm:mb-6 leading-tight">
              Manapasand Biryani House
            </h1>
            <p className="text-cream/90 text-base xs:text-lg sm:text-xl md:text-2xl mb-8 sm:mb-10 max-w-2xl mx-auto px-1">
              Authentic biryani & Indian cuisine. Every dish crafted with tradition, love, and the finest spices.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center">
              <Link href="/menu" className="btn-primary text-cream border-0">
                View Full Menu
              </Link>
              <Link href="/contact#order" className="btn-outline border-cream text-cream hover:bg-cream hover:text-charcoal">
                Order Now
              </Link>
            </div>
          </div>
        </section>

        {/* Veg / Non-Veg CTA */}
        <section className="section-padding bg-sand/30">
          <div className="max-w-7xl mx-auto text-center">
            <h2 className="font-display text-2xl xs:text-3xl sm:text-4xl md:text-5xl font-semibold text-charcoal mb-4 sm:mb-6">
              Veg & Non-Veg Options
            </h2>
            <p className="text-charcoal/80 text-xl max-w-2xl mx-auto mb-10">
              We serve everyone. Filter by Veg 🟢 or Non-Veg 🔴 and explore our complete menu.
            </p>
            <Link href="/menu" className="inline-block btn-primary">
              Explore Menu
            </Link>
          </div>
        </section>

        {/* Biryani Preview - Add to Cart */}
        <section className="section-padding bg-cream">
          <div className="max-w-7xl mx-auto">
            <p className="font-display text-terracotta text-lg tracking-widest uppercase mb-4">
              Our Speciality
            </p>
            <h2 className="font-display text-2xl xs:text-3xl sm:text-4xl md:text-5xl font-semibold text-charcoal mb-8 sm:mb-12">
              Biryani Collection
            </h2>
            <div className="grid grid-cols-1 xs:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
              {biryaniItems.map((item) => (
                <div key={item.id} className="group bg-white rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-shadow">
                  <div className="relative h-44 xs:h-48 sm:h-52 md:h-56 overflow-hidden">
                    <div
                      className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                      style={{ backgroundImage: item.image ? `url('${item.image}')` : undefined, backgroundColor: item.image ? undefined : "#E8DFD0" }}
                    />
                    <div className="absolute top-2 left-2 w-5 h-5 rounded-full bg-white/90 flex items-center justify-center">
                      <span className={`w-2.5 h-2.5 rounded-full ${item.type === "veg" ? "bg-green-600" : "bg-red-600"}`} />
                    </div>
                  </div>
                  <div className="p-4">
                    <h3 className="font-display text-lg sm:text-xl font-semibold text-charcoal truncate">{item.name}</h3>
                    <div className="flex items-center justify-between mt-2">
                      <p className="text-terracotta font-semibold">₹{item.price}</p>
                      <AddToCartButton item={item} onAdd={addToCart} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <Link href="/menu?cat=Biryani" className="inline-block mt-12 btn-primary">
              View All Biryani
            </Link>
          </div>
        </section>

        {/* Starters Preview - Add to Cart */}
        <section className="section-padding bg-sand/20">
          <div className="max-w-7xl mx-auto">
            <p className="font-display text-terracotta text-lg tracking-widest uppercase mb-4">
              Quick Bites
            </p>
            <h2 className="font-display text-2xl xs:text-3xl sm:text-4xl md:text-5xl font-semibold text-charcoal mb-8 sm:mb-12">
              Starters
            </h2>
            <div className="grid grid-cols-1 xs:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
              {starterItems.map((item) => (
                <div key={item.id} className="group bg-white rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-shadow">
                  <div className="relative h-44 xs:h-48 sm:h-52 md:h-56 overflow-hidden">
                    <div
                      className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                      style={{ backgroundImage: item.image ? `url('${item.image}')` : undefined, backgroundColor: item.image ? undefined : "#E8DFD0" }}
                    />
                    <div className="absolute top-2 left-2 w-5 h-5 rounded-full bg-white/90 flex items-center justify-center">
                      <span className={`w-2.5 h-2.5 rounded-full ${item.type === "veg" ? "bg-green-600" : "bg-red-600"}`} />
                    </div>
                  </div>
                  <div className="p-4">
                    <h3 className="font-display text-lg sm:text-xl font-semibold text-charcoal truncate">{item.name}</h3>
                    <div className="flex items-center justify-between mt-2">
                      <p className="text-terracotta font-semibold">₹{item.price}</p>
                      <AddToCartButton item={item} onAdd={addToCart} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <Link href="/menu?cat=Starters" className="inline-block mt-12 btn-primary">
              View All Starters
            </Link>
          </div>
        </section>

        {/* Menu Categories */}
        <section className="section-padding bg-sand/10">
          <div className="max-w-7xl mx-auto text-center">
            <h2 className="font-display text-2xl xs:text-3xl sm:text-4xl md:text-5xl font-semibold text-charcoal mb-8 sm:mb-12">
              Full Menu Categories
            </h2>
            <div className="flex flex-wrap justify-center gap-3 sm:gap-4">
              {menuCategories.map((cat) => (
                <Link
                  key={cat}
                  href={`/menu?cat=${encodeURIComponent(cat)}`}
                  className="px-6 py-3 bg-white rounded-lg shadow-md hover:shadow-lg hover:bg-terracotta hover:text-cream transition-all font-medium"
                >
                  {cat}
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Desserts Preview - Add to Cart */}
        <section className="section-padding bg-cream">
          <div className="max-w-7xl mx-auto">
            <p className="font-display text-terracotta text-lg tracking-widest uppercase mb-4">
              Sweet Endings
            </p>
            <h2 className="font-display text-2xl xs:text-3xl sm:text-4xl md:text-5xl font-semibold text-charcoal mb-8 sm:mb-12">
              Desserts
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
              {dessertItems.map((item) => (
                <div key={item.id} className="group bg-white rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-shadow">
                  <div className="relative h-40 xs:h-44 sm:h-48 overflow-hidden">
                    <div
                      className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                      style={{ backgroundImage: item.image ? `url('${item.image}')` : undefined, backgroundColor: item.image ? undefined : "#E8DFD0" }}
                    />
                    <div className="absolute top-2 left-2 w-5 h-5 rounded-full bg-white/90 flex items-center justify-center">
                      <span className={`w-2.5 h-2.5 rounded-full ${item.type === "veg" ? "bg-green-600" : "bg-red-600"}`} />
                    </div>
                  </div>
                  <div className="p-4">
                    <h3 className="font-display text-lg sm:text-xl font-semibold text-charcoal truncate">{item.name}</h3>
                    <div className="flex items-center justify-between mt-2">
                      <p className="text-terracotta font-semibold">₹{item.price}</p>
                      <AddToCartButton item={item} onAdd={addToCart} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <Link href="/menu?cat=Desserts" className="inline-block mt-12 btn-primary">
              View All Desserts
            </Link>
          </div>
        </section>

        {/* CTA Section */}
        <section className="section-padding bg-terracotta text-cream">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-display text-4xl md:text-5xl font-semibold mb-6">
              Craving Biryani?
            </h2>
            <p className="text-cream/90 text-xl mb-10">
              Order now or visit us for a dine-in experience.
            </p>
            <Link
              href="/contact#order"
              className="inline-block px-8 py-3 bg-cream text-terracotta font-medium hover:bg-sand transition-colors"
            >
              Order Now
            </Link>
          </div>
        </section>

        {/* Floating Cart Button - Zomato style */}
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
    </>
  );
}
