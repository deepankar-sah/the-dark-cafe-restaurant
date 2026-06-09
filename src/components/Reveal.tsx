"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "@/utils/gsap";

interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  y?: number;
}

export default function Reveal({
  children,
  delay = 0,
  duration = 1,
  y = 40,
}: RevealProps): React.JSX.Element {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;

    if (!el) return;

    gsap.set(el, {
      opacity: 0,
      y,
      willChange: "transform, opacity",
    });

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          gsap.to(el, {
            opacity: 1,
            y: 0,
            duration,
            delay,
            ease: "power3.out",
          });
        } else {
          gsap.to(el, {
            opacity: 0,
            y,
            duration: 0.5,
            ease: "power2.out",
          });
        }
      },
      {
        threshold: 0.15,
      }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
    };
  }, [delay, duration, y]);

  return <div ref={ref}>{children}</div>;
}