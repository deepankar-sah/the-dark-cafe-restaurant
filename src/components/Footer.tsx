import React from "react";
import Link from "next/link";

/**
 * Footer component for The Dark Cafe website.
 * Follows the visual design specifications for Surface Container Lowest background.
 */
export default function Footer(): React.JSX.Element {
  return (
    <footer className="bg-surface-container-lowest border-t border-primary/10 py-12 relative z-10 w-full">
      <div className="max-w-[1200px] mx-auto px-6 md:px-16 grid grid-cols-1 md:grid-cols-4 gap-8">
        
        {/* Brand Column */}
        <div className="flex flex-col gap-4 col-span-1 md:col-span-2">
          <span className="font-display text-2xl text-primary font-semibold">THE DARK CAFE</span>
          <p className="font-sans text-sm text-on-surface-variant max-w-sm leading-relaxed">
            Experience the finest late-night dining in Patna. Where culinary excellence meets a sophisticated noir atmosphere.
          </p>
          <div className="flex gap-4 mt-2">
            <a 
              href="https://instagram.com" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-on-surface-variant hover:text-primary transition-colors hover:scale-105"
              aria-label="Instagram Page"
            >
              <span className="material-symbols-outlined">camera_alt</span>
            </a>
            <a 
              href="mailto:contact@thedarkcafe.com" 
              className="text-on-surface-variant hover:text-primary transition-colors hover:scale-105"
              aria-label="Email Address"
            >
              <span className="material-symbols-outlined">mail</span>
            </a>
          </div>
        </div>

        {/* Explore Links Column */}
        <div className="flex flex-col gap-3">
          <h4 className="font-sans text-sm text-on-background uppercase tracking-wider font-semibold mb-2">Explore</h4>
          <Link href="/#menu" className="font-sans text-sm text-on-surface-variant hover:text-primary transition-colors hover:underline">
            Menu
          </Link>
          <Link href="/#contact" className="font-sans text-sm text-on-surface-variant hover:text-primary transition-colors hover:underline">
            Reservations
          </Link>
          <Link href="/#gallery" className="font-sans text-sm text-on-surface-variant hover:text-primary transition-colors hover:underline">
            Gallery
          </Link>
          <Link href="/#about" className="font-sans text-sm text-on-surface-variant hover:text-primary transition-colors hover:underline">
            About Us
          </Link>
        </div>

        {/* Legal and Extras Column */}
        <div className="flex flex-col gap-3">
          <h4 className="font-sans text-sm text-on-background uppercase tracking-wider font-semibold mb-2">More</h4>
          <Link href="/#contact" className="font-sans text-sm text-on-surface-variant hover:text-primary transition-colors hover:underline">
            Contact
          </Link>
          <a href="#" className="font-sans text-sm text-on-surface-variant hover:text-primary transition-colors hover:underline">
            Privacy Policy
          </a>
          <a href="#" className="font-sans text-sm text-on-surface-variant hover:text-primary transition-colors hover:underline">
            Terms of Service
          </a>
          <a href="#" className="font-sans text-sm text-on-surface-variant hover:text-primary transition-colors hover:underline">
            Late Night Delivery
          </a>
        </div>

      </div>

      {/* Footer copyright section */}
      <div className="max-w-[1200px] mx-auto px-6 md:px-16 mt-12 pt-8 border-t border-outline-variant/10 text-center md:text-left">
        <p className="font-sans text-sm text-on-surface-variant opacity-70">
          © {new Date().getFullYear()} The Dark Cafe & Restaurant Patna. Open until 3 AM daily.
        </p>
      </div>
    </footer>
  );
}
