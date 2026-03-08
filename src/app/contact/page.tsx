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
              {/* Contact Info */}
              <div>
                <h2 className="font-display text-2xl font-semibold text-charcoal mb-8">
                  Visit or Call Us
                </h2>
                <div className="space-y-6 text-charcoal/80">
                  <div>
                    <h3 className="font-medium text-charcoal mb-2">Address</h3>
                    <p>123 Food Street</p>
                    <p>City Center, 400001</p>
                  </div>
                  <div>
                    <h3 className="font-medium text-charcoal mb-2">Phone (Order / Reserve)</h3>
                    <p>
                      <a href="tel:+919876543210" className="hover:text-terracotta transition-colors">
                        +91 98765 43210
                      </a>
                    </p>
                  </div>
                  <div>
                    <h3 className="font-medium text-charcoal mb-2">Email</h3>
                    <p>
                      <a href="mailto:hello@manapasandbiryani.com" className="hover:text-terracotta transition-colors">
                        hello@manapasandbiryani.com
                      </a>
                    </p>
                  </div>
                  <div>
                    <h3 className="font-medium text-charcoal mb-2">Hours</h3>
                    <p>11:00 AM – 11:00 PM (All days)</p>
                  </div>
                </div>
              </div>

              {/* Order Form */}
              <div className="bg-sand/30 p-4 sm:p-6 md:p-8 rounded-lg">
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
                      className="w-full px-4 py-3 border border-sand bg-cream rounded focus:outline-none focus:ring-2 focus:ring-terracotta"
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
                      className="w-full px-4 py-3 border border-sand bg-cream rounded focus:outline-none focus:ring-2 focus:ring-terracotta"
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
                      className="w-full px-4 py-3 border border-sand bg-cream rounded focus:outline-none focus:ring-2 focus:ring-terracotta"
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
                      className="w-full px-4 py-3 border border-sand bg-cream rounded focus:outline-none focus:ring-2 focus:ring-terracotta resize-none"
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
