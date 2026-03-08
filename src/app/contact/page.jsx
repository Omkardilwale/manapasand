import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function ContactPage() {
  return (
    <>
      <Header />
      <main>
        <section className="pt-24 xs:pt-28 sm:pt-32 pb-12 sm:pb-16 px-4 xs:px-6 bg-sand/20">
          <div className="max-w-7xl mx-auto text-center">
            <p className="font-display text-terracotta text-sm sm:text-lg tracking-widest uppercase mb-3 sm:mb-4">
              Get in Touch
            </p>
            <h1 className="font-display text-3xl xs:text-4xl sm:text-5xl md:text-6xl font-semibold text-charcoal mb-4 sm:mb-6">
              Contact Us
            </h1>
            <p className="text-charcoal/80 text-base sm:text-lg md:text-xl max-w-2xl mx-auto">
              Order for delivery, reserve a table, or reach out with any questions.
            </p>
          </div>
        </section>

        <section className="section-padding" id="order">
          <div className="max-w-7xl mx-auto px-4 xs:px-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16">
              <div className="space-y-8">
                <h2 className="font-display text-2xl font-semibold text-charcoal mb-8">
                  Visit or Call Us
                </h2>
                <div className="space-y-6 text-charcoal/80">
                  <div className="flex gap-4">
                    <div className="w-10 h-10 rounded-xl bg-terracotta/10 flex items-center justify-center flex-shrink-0">
                      <svg className="w-5 h-5 text-terracotta" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                    </div>
                    <div>
                      <h3 className="font-medium text-charcoal mb-2">Address</h3>
                      <p>123 Food Street</p>
                      <p>City Center, 400001</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-10 h-10 rounded-xl bg-terracotta/10 flex items-center justify-center flex-shrink-0">
                      <svg className="w-5 h-5 text-terracotta" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                    </div>
                    <div>
                      <h3 className="font-medium text-charcoal mb-2">Phone (Order / Reserve)</h3>
                      <p>
                        <a href="tel:+919876543210" className="hover:text-terracotta transition-colors">
                          +91 98765 43210
                        </a>
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-10 h-10 rounded-xl bg-terracotta/10 flex items-center justify-center flex-shrink-0">
                      <svg className="w-5 h-5 text-terracotta" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                    </div>
                    <div>
                      <h3 className="font-medium text-charcoal mb-2">Email</h3>
                      <p>
                        <a href="mailto:hello@manapasandbiryani.com" className="hover:text-terracotta transition-colors">
                          hello@manapasandbiryani.com
                        </a>
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-10 h-10 rounded-xl bg-terracotta/10 flex items-center justify-center flex-shrink-0">
                      <svg className="w-5 h-5 text-terracotta" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    </div>
                    <div>
                      <h3 className="font-medium text-charcoal mb-2">Hours</h3>
                      <p>11:00 AM – 11:00 PM (All days)</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-sand/30 p-4 sm:p-6 md:p-8 rounded-2xl shadow-card">
                <h2 className="font-display text-2xl font-semibold text-charcoal mb-6">
                  Place an Order / Reserve Table
                </h2>
                <form className="space-y-4">
                  <div>
                    <label htmlFor="type" className="block text-sm font-medium text-charcoal mb-1">
                      I want to
                    </label>
                    <select
                      id="type"
                      className="w-full px-4 py-3 border border-sand bg-cream rounded-xl focus:outline-none focus:ring-2 focus:ring-terracotta transition-shadow"
                    >
                      <option>Place an order</option>
                      <option>Reserve a table</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-charcoal mb-1">
                      Your Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      placeholder="Your name"
                      className="w-full px-4 py-3 border border-sand bg-cream rounded-xl focus:outline-none focus:ring-2 focus:ring-terracotta transition-shadow"
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-charcoal mb-1">
                      Phone
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      placeholder="+91 98765 43210"
                      className="w-full px-4 py-3 border border-sand bg-cream rounded-xl focus:outline-none focus:ring-2 focus:ring-terracotta transition-shadow"
                    />
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-charcoal mb-1">
                      Order details / Special requests
                    </label>
                    <textarea
                      id="message"
                      rows={4}
                      placeholder="Describe your order or table reservation details..."
                      className="w-full px-4 py-3 border border-sand bg-cream rounded-xl focus:outline-none focus:ring-2 focus:ring-terracotta resize-none transition-shadow"
                    />
                  </div>
                  <button type="submit" className="w-full btn-primary py-4">
                    Submit
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
