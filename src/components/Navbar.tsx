"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

/**
 * Navigation item representation structure.
 */
interface NavItem {
  label: string;
  href: string;
}

/**
 * Navigation items pointing to the home page section anchors to support single-page smooth scrolling.
 */
const navItems: NavItem[] = [
  { label: "Home", href: "/#home" },
  { label: "Menu", href: "/#menu" },
  { label: "About", href: "/#about" },
  { label: "Gallery", href: "/#gallery" },
  { label: "Contact", href: "/#contact" },
];

/**
 * Navbar component for The Dark Cafe website.
 * Features a sticky transparent glassmorphic background that transitions on scroll,
 * active link indication, and a fully functional responsive mobile drawer menu.
 */
export default function Navbar(): React.JSX.Element {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Monitor scroll height to apply darker background for legibility
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ease-in-out border-b ${
        isScrolled
          ? "bg-background/90 backdrop-blur-xl border-outline-variant/20 py-3"
          : "bg-transparent border-transparent py-5"
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-6 md:px-16 flex justify-between items-center">
        {/* Brand Logo */}
        <Link
          href="/"
          className="font-display text-2xl md:text-3xl text-primary tracking-tighter font-semibold hover:opacity-90 transition-opacity"
        >
          THE DARK CAFE
        </Link>

        {/* Desktop Navigation Menu Links */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`font-sans text-sm uppercase tracking-widest transition-all duration-200 pb-1 border-b-2 ${
                  isActive
                    ? "text-primary border-primary font-semibold"
                    : "text-on-surface-variant border-transparent hover:text-primary hover:bg-surface-variant/10 px-2 py-1 rounded"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>

        {/* Desktop CTA Action Button */}
        <Link
          href="/#contact"
          className="hidden md:block bg-secondary-container text-on-background hover:bg-[#8B0000] font-sans text-sm font-semibold uppercase tracking-wider px-6 py-3 rounded-xl transition-all duration-300 glow-red-hover cursor-pointer"
        >
          Reserve Table
        </Link>

        {/* Mobile Menu Hamburger Button */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden text-primary p-2 focus:outline-none flex items-center justify-center min-w-[48px] min-h-[48px]"
          aria-label="Toggle navigation menu"
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu Sidebar Overlay Drawer */}
      <div
        className={`fixed inset-y-0 right-0 w-72 bg-[#131313] z-40 transform transition-transform duration-300 ease-in-out border-l border-outline-variant/20 shadow-2xl p-6 ${
          isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
        } md:hidden`}
      >
        {/* Close Button Inside Drawer to ensure Touch-First Accessibility */}
        <button
          onClick={() => setIsMobileMenuOpen(false)}
          className="absolute top-4 right-4 text-on-surface-variant hover:text-primary p-2 focus:outline-none flex items-center justify-center min-w-[44px] min-h-[44px]"
          aria-label="Close navigation menu"
        >
          <X size={24} />
        </button>

        <div className="flex flex-col h-full justify-between pt-16 pb-8">
          <div className="flex flex-col gap-6">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`font-sans text-base uppercase tracking-widest py-2 border-b border-outline-variant/10 ${
                    isActive ? "text-primary font-semibold" : "text-on-surface-variant"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>

          <Link
            href="/#contact"
            onClick={() => setIsMobileMenuOpen(false)}
            className="w-full text-center bg-secondary-container text-on-background py-4 rounded-xl font-sans text-sm font-semibold uppercase tracking-widest glow-red-hover"
          >
            Reserve Table
          </Link>
        </div>
      </div>
    </nav>
  );
}
