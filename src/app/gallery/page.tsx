import React from "react";
import GallerySection from "@/components/GallerySection";

/**
 * Gallery page component shell for The Dark Cafe website.
 * Renders the shared, animated GallerySection component.
 */
export default function Gallery(): React.JSX.Element {
  return (
    <div data-testid="gallery-page" className="pt-20 bg-background w-full">
      <GallerySection />
    </div>
  );
}
