"use client";

import React, { useRef, useState, useEffect } from "react";
import Link from "next/link";
import { useGSAP } from "@gsap/react";
import { gsap, ScrollTrigger } from "@/utils/gsap";
import { Clock, MapPin, Flame, ArrowRight } from "lucide-react";

// Import reusable section components
import AboutSection from "@/components/AboutSection";
import MenuSection from "@/components/MenuSection";
import GallerySection from "@/components/GallerySection";
import ReviewsSection from "@/components/ReviewsSection";
import ContactSection from "@/components/ContactSection";

/**
 * Home component for The Dark Cafe website.
 * Consolidates all page sections (About, Menu, Gallery, Contact) onto the homepage
 * to create a seamless, fully animated single-page scrolling experience.
 * Features a high-fidelity image sequence scroll animation in the Hero section.
 */
export default function Home(): React.JSX.Element {
  const heroTriggerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [imagesLoaded, setImagesLoaded] = useState(false);
  const imagesRef = useRef<HTMLImageElement[]>([]);

  useEffect(() => {
  if (imagesLoaded) {
    ScrollTrigger.refresh(true);
  }
  }, [imagesLoaded]);
  
  useEffect(() => {
  if (!imagesLoaded) return;

  const timer = setTimeout(() => {
    ScrollTrigger.refresh(true);
  }, 500);

  return () => clearTimeout(timer);
}, [imagesLoaded]);

  // Pre-load all 229 images on mount
  useEffect(() => {
    const numFrames = 229;
    const loadedImages: HTMLImageElement[] = [];
    let loadedCount = 0;

    const handleImageLoad = () => {
      loadedCount++;
      if (loadedCount === numFrames) {
        setImagesLoaded(true);
      }
    };

    for (let i = 1; i <= numFrames; i++) {
      const img = new Image();
      // Load frames matching path public/images/ezgif-frame-XXX.jpg
      img.src = `/images/ezgif-frame-${String(i).padStart(3, "0")}.jpg`;
      img.onload = handleImageLoad;
      img.onerror = handleImageLoad; // Resilient to failed frames
      loadedImages.push(img);
    }
    imagesRef.current = loadedImages;
  }, []);

  // Helper function to draw a frame onto the Canvas (Aspect Ratio: Cover fit)
  const drawImage = (index: number) => {
    const canvas = canvasRef.current;
    if (!canvas || !imagesRef.current[index]) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const img = imagesRef.current[index];

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Calculate aspect ratio fit (cover)
    const canvasRatio = canvas.width / canvas.height;
    const imgRatio = img.width / img.height;
    let drawWidth = canvas.width;
    let drawHeight = canvas.height;
    let drawX = 0;
    let drawY = 0;

    if (canvasRatio > imgRatio) {
      drawHeight = canvas.width / imgRatio;
      drawY = (canvas.height - drawHeight) / 2;
    } else {
      drawWidth = canvas.height * imgRatio;
      drawX = (canvas.width - drawWidth) / 2;
    }

    ctx.drawImage(img, drawX, drawY, drawWidth, drawHeight);
  };

  // Keep Canvas viewport sized correctly
  useEffect(() => {
    const handleResize = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      if (imagesRef.current.length > 0) {
        drawImage(0);
      }
    };

    window.addEventListener("resize", handleResize);
    handleResize();

    return () => window.removeEventListener("resize", handleResize);
  }, [imagesLoaded]);

  // GSAP ScrollTrigger Pinning & Scrubbing
  useGSAP(
    () => {
      // 1. Initial Page Load Text Fade-in Timeline
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from(".hero-kicker", { y: 24, opacity: 0, duration: 0.8 })
        .from(".hero-title .word", { y: 80, opacity: 0, stagger: 0.12, duration: 1.1 }, "-=0.4")
        .from(".hero-sub", { y: 20, opacity: 0, duration: 0.8 }, "-=0.5")
        .from(".hero-cta", { y: 20, opacity: 0, stagger: 0.1, duration: 0.6 }, "-=0.4")
        .from(".hero-strip-item", { y: 20, opacity: 0, stagger: 0.1, duration: 0.6 }, "-=0.3");

      // 2. Play Image Sequence Linked to Scroll Position
      if (imagesLoaded && imagesRef.current.length > 0) {
        const obj = { frame: 0 };
        const numFrames = 229;

        // Draw initial frame
        drawImage(0);

        // Scrub frame index on scroll
        gsap.to(obj, {
          frame: numFrames - 1,
          snap: "frame",
          ease: "none",
          scrollTrigger: {
            trigger: heroTriggerRef.current,
            start: "top top",
            end: "+=250%", // Pin length (amount of scrolling)
            scrub: true,
            pin: true,
            onUpdate: () => {
              const index = Math.round(obj.frame);
              drawImage(index);
            },
          },
        });

        // Fade out overlay text content as user scrolls down the pin
        gsap.to(".hero-content-overlay", {
          opacity: 0,
          yPercent: -20,
          ease: "power1.inOut",
          scrollTrigger: {
            trigger: heroTriggerRef.current,
            start: "top top",
            end: "+=80%",
            scrub: true,
          },
        });

        // Refresh all ScrollTriggers on the page to adjust for the pinning spacer
        setTimeout(() => {
          ScrollTrigger.refresh();
        }, 100);
      }
    },
    { dependencies: [imagesLoaded], scope: heroTriggerRef }
  );

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    "name": "The Dark Cafe & Restaurant",
    "image": "https://lh3.googleusercontent.com/aida-public/AB6AXuCpka55zaENRz4uqegxS60M3W04f3A5KFJOGVfU6kbXjTYWX8_6SArmEQP5iQ01BQNoxFgFYVRN_ovM60zTvkMF6xdXP7wIqJ-X9oMaDA63lyY3DFoLNwSEgvqu_lEGszLJwya7Bk3ZeTHbrX3lTd8GZji_un6rrC6M3SYDHDKMHZv5OPmqxUy9V7QW021IOl-hjxhtF7M5LJO86_PJKgvPkrdMjzihnn9tQwiaG0QH_kMaopvR_SAM1oISFSOIeNNGIFD20ApJQjWx",
    "@id": "https://thedarkcafe.com",
    "url": "https://thedarkcafe.com",
    "telephone": "+918804584435",
    "priceRange": "$$",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Fraser Road Area",
      "addressLocality": "Patna",
      "addressRegion": "Bihar",
      "postalCode": "800001",
      "addressCountry": "IN"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": "25.6119",
      "longitude": "85.1376"
    },
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday"
        ],
        "opens": "10:00",
        "closes": "03:00"
      }
    ],
    "servesCuisine": [
      "Indian",
      "Chinese",
      "Afghani",
      "Tandoori",
      "Western"
    ]
  };

  return (
    <div data-testid="home-page" className="w-full bg-background overflow-hidden relative">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      
      {/* Pinned Hero Container */}
      <div ref={heroTriggerRef} className="w-full relative">
        {/* HERO SECTION */}
        <section
          id="home"
          className="relative h-screen min-h-[640px] overflow-hidden bg-noir flex items-center justify-center scroll-mt-20 w-full"
        >
          {/* HTML5 Image Sequence Canvas */}
          <canvas
            ref={canvasRef}
            className="absolute inset-0 w-full h-full z-0 pointer-events-none transition-opacity duration-500"
            style={{ opacity: imagesLoaded ? 1 : 0 }}
          />

          {/* Fallback Static Background (Until images load) */}
          {!imagesLoaded && (
            <div
              className="absolute inset-0 z-0 bg-cover bg-center"
              style={{
                backgroundImage: 'url("/images/ezgif-frame-001.jpg")',
                filter: "brightness(0.35) saturate(1.1)",
              }}
            />
          )}
          
          {/* Dark overlay to ensure text contrast */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#0D0D0D]/50 via-[#0D0D0D]/65 to-[#0D0D0D] z-10" />

          <div className="hero-content-overlay relative z-20 h-full max-w-7xl w-full mx-auto px-6 md:px-16 flex flex-col justify-center mt-12">
            <div className="hero-kicker kicker opacity-0">An Original Patna Experience</div>
            <h1
              data-testid="hero-title"
              className="hero-title font-display text-[2.6rem] sm:text-6xl lg:text-[5.5rem] leading-[1.02] font-bold mt-6 max-w-5xl overflow-hidden"
            >
              <span className="word inline-block mr-3 opacity-0">Where</span>
              <span className="word inline-block mr-3 opacity-0">the</span>
              <span className="word inline-block mr-3 opacity-0" style={{ color: "#C9A84C", fontStyle: "italic" }}>Night</span>
              <span className="word inline-block mr-3 opacity-0">Gets</span>
              <span className="word inline-block opacity-0">Tastier.</span>
            </h1>
            <p className="hero-sub mt-7 max-w-xl text-base md:text-lg text-[#F5F0E8]/80 leading-relaxed opacity-0">
              Patna's first full-fledged multi-cuisine restaurant — open till 3 AM, every single day.
              Tandoor smoke, mocktail mist, and a candle on every table.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link href="#contact" data-testid="hero-reserve-btn" className="hero-cta btn-primary opacity-0">
                Reserve a Table <ArrowRight size={16} />
              </Link>
              <Link href="#menu" data-testid="hero-menu-btn" className="hero-cta btn-secondary opacity-0">
                View Menu
              </Link>
            </div>

            {/* Intro strip */}
            <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl">
              {[
                { icon: Flame, label: "Dine-In · Drive-Through · Delivery" },
                { icon: Clock, label: "Open 10 AM – 3 AM Daily" },
                { icon: MapPin, label: "Fraser Road, Patna" },
              ].map((s, i) => (
                <div key={i} className="hero-strip-item flex items-center gap-3 text-sm text-[#F5F0E8]/80 opacity-0">
                  <span className="w-9 h-9 grid place-items-center rounded-full border border-[#C9A84C]/40 text-[#C9A84C]">
                    <s.icon size={16} />
                  </span>
                  {s.label}
                </div>
              ))}
            </div>
          </div>

          {/* Scroll cue */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-[#C9A84C]/60 text-[0.7rem] tracking-[0.4em] uppercase animate-pulse z-20">
            Scroll
          </div>
        </section>
      </div>

      {/* Stacked Page Sections */}
      <AboutSection />
      
      <div className="gold-divider max-w-5xl mx-auto" />
      
      <MenuSection />
      
      <div className="gold-divider max-w-5xl mx-auto" />
      
      <GallerySection />
      
      <div className="gold-divider max-w-5xl mx-auto" />
      
      <ReviewsSection />
      
      <div className="gold-divider max-w-5xl mx-auto" />
      
      <ContactSection />
    </div>
  );
}
