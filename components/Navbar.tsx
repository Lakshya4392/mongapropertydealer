"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { RoleSwitcher } from "./RoleSwitcher";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Properties", href: "/properties" },
  { name: "Contact", href: "/contact" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";
  const isAppPage = pathname.startsWith("/dashboard") || pathname.startsWith("/admin");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Determine navbar theme based on scroll and page
  const isDarkTheme = !isScrolled && isHome;

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      isScrolled || !isHome
        ? "bg-white/95 backdrop-blur-md py-4 shadow-sm" 
        : "bg-transparent py-8"
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3 group">
            <div className={`h-10 w-10 rounded-xl flex items-center justify-center transition-all duration-500 ${
              isDarkTheme ? "bg-white" : "bg-black"
            }`}>
              <div className={`h-3 w-3 rounded-full transition-all duration-500 ${
                isDarkTheme ? "bg-black" : "bg-white"
              } group-hover:scale-125`} />
            </div>
            <span className={`text-xl font-bold tracking-tighter transition-colors duration-500 ${
              isDarkTheme ? "text-white" : "text-gray-900"
            }`}>
              Monga Property
            </span>
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center space-x-12">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={`text-[11px] font-bold uppercase tracking-[0.3em] transition-all duration-500 hover:opacity-50 ${
                  isDarkTheme ? "text-white" : "text-gray-900"
                } ${pathname === link.href ? "opacity-100" : "opacity-60"}`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden md:block">
            <Link 
              href="/dashboard"
              className={`px-10 py-4 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all duration-700 active:scale-95 ${
                isDarkTheme 
                  ? "bg-white text-black hover:bg-gray-100 shadow-xl" 
                  : "bg-black text-white hover:bg-gray-800 shadow-xl"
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
