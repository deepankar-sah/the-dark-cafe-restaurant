import React from "react";
import AboutSection from "@/components/AboutSection";

/**
 * About page component shell for The Dark Cafe website.
 * Renders the shared, animated AboutSection component, ensuring design system consistency.
 */
export default function About(): React.JSX.Element {
  return (
    <div data-testid="about-page" className="pt-20 bg-background w-full">
      <AboutSection />
    </div>
  );
}
