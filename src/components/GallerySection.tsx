"use client";

import React, { useState, useRef } from "react";
import { GALLERY } from "@/data/menu";
import Reveal from "@/components/Reveal";
import { X } from "lucide-react";

interface GalleryPhoto {
  src: string;
  alt: string;
}

/**
 * GallerySection component.
 * Reusable layout block presenting the balanced masonry grid and lightbox overlay.
 */
export default function GallerySection(): React.JSX.Element {
  const [openPhoto, setOpenPhoto] = useState<GalleryPhoto | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <section
      ref={containerRef}
      id="gallery"
      className="py-24 px-6 md:px-16 w-full bg-background overflow-hidden relative scroll-mt-20"
    >
      <div className="max-w-[1200px] mx-auto">
        <Reveal>
          <div className="kicker">Gallery</div>
        </Reveal>
        <Reveal delay={0.1}>
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold mt-4 max-w-4xl leading-[1.05]">
            Taste It With Your <span style={{ color: "#C9A84C", fontStyle: "italic" }}>Eyes</span> First.
          </h1>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="mt-5 text-[#F5F0E8]/70 max-w-xl text-sm md:text-base leading-relaxed">
            Mocktail mist, tandoori grill smoke, and candlelight reflecting on smiles. A peek inside The Dark.
          </p>
        </Reveal>

        {/* Balanced Masonry Photo Grid */}
        <div className="mt-16 columns-1 sm:columns-2 lg:columns-3 gap-5 [column-fill:_balance]">
          {GALLERY.map((g, i) => (
            <Reveal key={g.src} delay={(i % 3) * 0.06}>
              <button
                onClick={() => setOpenPhoto(g)}
                data-testid={`gallery-item-${i}`}
                className="mb-5 block w-full rounded-lg overflow-hidden group relative break-inside-avoid border border-outline-variant/15 cursor-pointer focus:outline-none"
                style={{ aspectRatio: i % 3 === 1 ? "4/5" : "3/4" }}
              >
                <img
                  src={g.src}
                  alt={g.alt}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                {/* Visual shade gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D]/75 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-300" />
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Lightbox Overlay Modal */}
      {openPhoto && (
        <div
          data-testid="gallery-lightbox"
          className="fixed inset-0 z-[60] bg-[#0D0D0D]/95 backdrop-blur-xl grid place-items-center p-6 animate-fade-in"
          onClick={() => setOpenPhoto(null)}
        >
          {/* Close button */}
          <button
            data-testid="gallery-lightbox-close"
            className="absolute top-6 right-6 text-[#F5F0E8] hover:text-[#C9A84C] transition-colors cursor-pointer"
            onClick={() => setOpenPhoto(null)}
            aria-label="Close Lightbox"
          >
            <X size={28} />
          </button>
          
          <img
            src={openPhoto.src}
            alt={openPhoto.alt}
            className="max-h-[88vh] max-w-[92vw] rounded-lg border border-outline-variant/35 shadow-2xl"
            onClick={(e) => e.stopPropagation()} // Prevent close on image click
          />
        </div>
      )}
    </section>
  );
}
