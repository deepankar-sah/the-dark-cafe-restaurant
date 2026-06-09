"use client";

import React, { useRef } from "react";
import { Star, MessageCircle, Clock, MapPin } from "lucide-react";
import Reveal from "@/components/Reveal";

const STATS = [
  { icon: Star, label: "Google Rating", value: "4.4 ★" },
  { icon: MessageCircle, label: "Happy Reviews", value: "1,300+" },
  { icon: Clock, label: "Open Till", value: "3 AM" },
  { icon: MapPin, label: "Located At", value: "Fraser Road" },
];

/**
 * AboutSection component.
 * Reusable layout block featuring story timeline, bento grids, and manifesto.
 */
export default function AboutSection(): React.JSX.Element {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <section
      ref={containerRef}
      id="about"
      className="py-24 px-6 md:px-16 w-full bg-background overflow-hidden relative scroll-mt-20"
    >
      <div className="max-w-[1200px] mx-auto">
        <Reveal>
          <div className="kicker">Our Story</div>
        </Reveal>
        <Reveal delay={0.1}>
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold mt-4 max-w-4xl leading-[1.05]">
            Patna's Original<br />
            <span style={{ color: "#C9A84C", fontStyle: "italic" }}>Dark</span> Experience.
          </h1>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <Reveal>
            <div
              className="h-[460px] lg:h-[600px] rounded-lg overflow-hidden relative border border-outline-variant/25"
              style={{
                backgroundImage:
                  'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBy-0mCYM4R7DKBOlKWP5d0neIdS-EIOYlOhghhqM1RBuwuPJvc94YnlNTizIYkgxQtyEYUQUmB9qJ8Ck-x4hLtUKNORtez44XZr5a6A_0RG7Rwnhqp6P4HfHrrQzgAqpv6MoDl_fuoMNNG6YEi73TGTOCawqJe8CFcmszGKDhgjsqYsAjkpjDgwTLt3jtBFsrDL0M7IMfTSGIFyO1roD85W5owlKwaN07iF_eW6QhIxHlsTeiujvMDJwDelPbhwiVj_-RYAzYfDW_3")',
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D] via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 font-display italic text-2xl text-[#F5F0E8] font-bold">
                &ldquo;They come for the feeling.&rdquo;
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="space-y-6 text-[#F5F0E8]/80 text-base md:text-lg leading-relaxed">
              <p>
                The Dark Cafe & Restaurant was born from a simple idea —{" "}
                <span className="text-[#F5F0E8] font-semibold">great food shouldn't have a closing time</span>.
                We opened our doors at Fraser Road as Patna's 1st full-fledged restaurant with dedicated sections
                for every kind of gathering.
              </p>
              <p>
                From our sizzling wood-fired tandoor to our late-night mocktail bar, every corner of The Dark Cafe is
                designed to make you feel at home — in the dark.
              </p>
              <p className="font-display italic text-2xl text-[#C9A84C] !mt-10 font-bold leading-relaxed">
                Our regulars don't just come for the food.
                <br />
                They come for the feeling.
              </p>
            </div>
          </Reveal>
        </div>

        {/* Stats Section */}
        <div className="mt-28">
          <div className="gold-divider mb-14" />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {STATS.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.08}>
                <div data-testid={`stat-${i}`} className="text-center md:text-left">
                  <s.icon size={20} className="text-[#C9A84C] mx-auto md:mx-0" />
                  <div className="font-display text-4xl md:text-5xl font-bold mt-3 text-[#F5F0E8]">{s.value}</div>
                  <div className="mt-2 text-xs tracking-[0.28em] uppercase text-[#F5F0E8]/55 font-semibold">{s.label}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Brand Manifesto Section */}
        <div className="mt-32 max-w-3xl mx-auto text-center">
          <Reveal>
            <div className="kicker">The Manifesto</div>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 font-display text-3xl md:text-4xl leading-[1.3] text-[#F5F0E8] font-bold">
              We believe a meal is more than a transaction. It's a pause, a candle, a conversation —
              and sometimes, the best part of someone's{" "}
              <span style={{ color: "#C9A84C", fontStyle: "italic" }}>day</span>.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
