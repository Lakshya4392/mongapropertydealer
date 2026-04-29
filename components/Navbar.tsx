"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  { name: "Property List", href: "/properties" },
  { name: "Contact us", href: "/contact" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? "bg-white/95 backdrop-blur-md shadow-sm py-4" : "bg-transparent py-6"}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link href="/" className="flex items-center space-x-3">
              <div className={`flex items-center justify-center h-9 w-9 rounded-xl transition-all duration-500 ${isScrolled ? "bg-black" : "bg-white"}`}>
                <div className={`h-4 w-4 rounded-sm transition-colors duration-500 ${isScrolled ? "bg-white" : "bg-gray-900"}`}></div>
              </div>
              <span className={`text-2xl font-bold tracking-tighter transition-colors duration-500 ${isScrolled ? "text-black" : "text-white"}`}>
                Monga Property
              </span>
            </Link>
          </div>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center space-x-12">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={`text-[13px] font-bold uppercase tracking-[0.2em] transition-all duration-500 hover:opacity-60 ${isScrolled ? "text-gray-900" : "text-white"}`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden md:block">
            <Link
              href="/get-started"
              className={`px-8 py-3 rounded-full text-[12px] font-bold uppercase tracking-widest transition-all duration-500 ${
                isScrolled 
                  ? "bg-black text-white hover:bg-gray-800 shadow-xl" 
                  : "bg-white text-black hover:bg-gray-100 shadow-lg"
              }`}
            >
              Get Started
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
