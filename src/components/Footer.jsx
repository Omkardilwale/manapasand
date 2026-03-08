import Link from "next/link";

const footerLinks = {
  explore: [
    { href: "/menu", label: "Full Menu" },
    { href: "/my-orders", label: "My Orders" },
    { href: "/menu?cat=biryani", label: "Biryani" },
    { href: "/menu?cat=desserts", label: "Desserts" },
    { href: "/contact", label: "Contact Us" },
  ],
  contact: {
    address: "123 Food Street, City Center",
    phone: "+91 98765 43210",
    email: "hello@manapasandbiryani.com",
  },
};

export default function Footer() {
  return (
    <footer className="bg-charcoal text-cream">
      <div className="max-w-7xl mx-auto section-padding">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 md:gap-12">
          <div>
            <h3 className="font-display text-xl sm:text-2xl font-semibold mb-4">Manapasand Biryani House</h3>
            <p className="text-cream/80 text-base sm:text-lg leading-relaxed">
              Authentic biryani and Indian cuisine. Where every bite tells a story of tradition and flavor.
            </p>
          </div>

          <div>
            <h4 className="font-display text-lg font-semibold mb-4">Explore</h4>
            <ul className="space-y-2">
              {footerLinks.explore.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-cream/80 hover:text-terracotta transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-lg font-semibold mb-4">Contact</h4>
            <address className="not-italic text-cream/80 space-y-2">
              <p>{footerLinks.contact.address}</p>
              <p>
                <a href={`tel:${footerLinks.contact.phone}`} className="hover:text-terracotta transition-colors">
                  {footerLinks.contact.phone}
                </a>
              </p>
              <p>
                <a href={`mailto:${footerLinks.contact.email}`} className="hover:text-terracotta transition-colors">
                  {footerLinks.contact.email}
                </a>
              </p>
            </address>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-cream/20 text-center text-cream/60 text-sm">
          <p className="mb-1">Manapasand Biryani House — Where tradition meets taste</p>
          <p>© {new Date().getFullYear()} Manapasand Biryani House. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
