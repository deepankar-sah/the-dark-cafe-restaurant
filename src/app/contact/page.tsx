import React from "react";
import ContactSection from "@/components/ContactSection";

/**
 * Contact page component shell for The Dark Cafe website.
 * Renders the shared, interactive ContactSection component.
 */
export default function Contact(): React.JSX.Element {
  return (
    <div data-testid="contact-page" className="pt-20 bg-background w-full">
      <ContactSection />
    </div>
  );
}
