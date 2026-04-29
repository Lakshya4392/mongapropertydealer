import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";

const footerLinks = {
  quickLinks: [
    { name: "Home", href: "/" },
    { name: "Listings", href: "/properties" },
    { name: "About Us", href: "/about" },
    { name: "Contact", href: "/contact" },
  ],
  services: [
    { name: "Buy Property", href: "/properties" },
    { name: "Sell Property", href: "/contact" },
    { name: "Rent Property", href: "/properties" },
    { name: "Vacation Stays", href: "/explore" },
  ],
  contact: {
    address: "77 Park Avenue, New York, NY 10016",
    phone: "+1 (234) 567-890",
    email: "concierge@mongaproperty.com",
  },
};

export function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 lg:gap-24">
          {/* Company Info */}
          <div className="space-y-8">
            <div className="flex items-center">
              <div className="h-8 w-8 bg-black rounded-lg flex items-center justify-center mr-3 shadow-sm">
                <div className="h-3 w-3 bg-white rounded-full" />
              </div>
              <span className="font-bold text-2xl tracking-tighter text-gray-900">Monga Property</span>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed max-w-xs">
              Curating extraordinary stays and investment opportunities across the most exclusive locales in the world.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-gray-900 mb-6 uppercase text-xs tracking-widest">Company</h4>
            <ul className="space-y-4">
              {footerLinks.quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-500 hover:text-black transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-bold text-gray-900 mb-6 uppercase text-xs tracking-widest">Services</h4>
            <ul className="space-y-4">
              {footerLinks.services.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-500 hover:text-black transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-gray-900 mb-6 uppercase text-xs tracking-widest">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3 text-sm text-gray-500">
                <MapPin className="h-4 w-4 shrink-0 mt-0.5 text-gray-400" />
                <span>{footerLinks.contact.address}</span>
              </li>
              <li className="flex items-center space-x-3 text-sm text-gray-500">
                <Phone className="h-4 w-4 shrink-0 text-gray-400" />
                <a href={`tel:${footerLinks.contact.phone}`} className="hover:text-black">
                  {footerLinks.contact.phone}
                </a>
              </li>
              <li className="flex items-center space-x-3 text-sm text-gray-500">
                <Mail className="h-4 w-4 shrink-0 text-gray-400" />
                <a href={`mailto:${footerLinks.contact.email}`} className="hover:text-black">
                  {footerLinks.contact.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-gray-50 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-gray-400">&copy; {new Date().getFullYear()} Monga Property. All rights reserved.</p>
          <div className="flex space-x-6">
            <Link href="#" className="text-xs text-gray-400 hover:text-black">Privacy Policy</Link>
            <Link href="#" className="text-xs text-gray-400 hover:text-black">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
