"use client";

import React, { useState, useRef } from "react";
import { MENU } from "@/data/menu";
import Reveal from "@/components/Reveal";

/**
 * MenuSection component.
 * Reusable layout block displaying the categories list, blurb details,
 * and pricing items with dotted leaders.
 */
export default function MenuSection(): React.JSX.Element {
  const [activeCategory, setActiveCategory] = useState<string>(MENU[0].id);
  const containerRef = useRef<HTMLDivElement>(null);

  // Smooth scroll to the corresponding category element
  const handleScrollToCategory = (id: string) => {
    setActiveCategory(id);
    const element = document.getElementById(`cat-${id}`);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      ref={containerRef}
      id="menu"
      className="py-24 px-6 md:px-16 w-full bg-background overflow-hidden relative scroll-mt-20"
    >
      <div className="max-w-[1200px] mx-auto">
        <Reveal>
          <div className="kicker">The Menu</div>
        </Reveal>
        <Reveal delay={0.1}>
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold mt-4 max-w-4xl leading-[1.05]">
            A Menu as Bold<br />as the <span style={{ color: "#C9A84C", fontStyle: "italic" }}>Vibe.</span>
          </h1>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="mt-5 text-[#F5F0E8]/70 max-w-xl text-sm md:text-base leading-relaxed">
            From smoky tandoori to creamy butter masala curries — there's always something new to try.
            Pricing roughly ₹200 – ₹1,000 per person.
          </p>
        </Reveal>

        {/* Sticky category strip */}
        <div className="mt-12 flex gap-3 overflow-x-auto no-scrollbar pb-2.5 sticky top-20 z-30 bg-[#0D0D0D]/80 backdrop-blur-md -mx-6 px-6 md:mx-0 md:px-0 border-b border-outline-variant/15">
          {MENU.map((c) => (
            <button
              key={c.id}
              onClick={() => handleScrollToCategory(c.id)}
              data-testid={`category-tab-${c.id}`}
              className={`whitespace-nowrap px-6 py-3.5 rounded-full text-xs tracking-[0.25em] uppercase font-semibold border transition-all cursor-pointer ${
                activeCategory === c.id
                  ? "bg-[#C9A84C] text-[#0D0D0D] border-[#C9A84C] shadow-[0_0_12px_rgba(201,168,76,0.3)]"
                  : "text-[#F5F0E8] border-[#C9A84C]/30 hover:border-[#C9A84C]"
              }`}
            >
              {c.title}
            </button>
          ))}
        </div>

        {/* Categories Section List */}
        <div className="mt-20 space-y-28">
          {MENU.map((cat, idx) => (
            <section
              key={cat.id}
              id={`cat-${cat.id}`}
              data-testid={`menu-section-${cat.id}`}
              className="scroll-mt-36 w-full"
            >
              <Reveal>
                <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.4fr] gap-10 items-start">
                  
                  {/* Left Column: Category Description & Image */}
                  <div>
                    <div className="kicker">{`0${idx + 1} / 0${MENU.length}`}</div>
                    <h2 className="font-display text-4xl md:text-5xl font-bold mt-3 text-on-surface">
                      {cat.title}
                    </h2>
                    <p className="mt-4 text-[#F5F0E8]/70 leading-relaxed max-w-md text-sm md:text-base">
                      {cat.blurb}
                    </p>
                    <div
                      className="mt-8 h-56 md:h-72 rounded-lg overflow-hidden border border-outline-variant/20"
                      style={{
                        backgroundImage: `url(${cat.image})`,
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                      }}
                    >
                      <div className="w-full h-full bg-gradient-to-t from-[#0D0D0D]/50 to-transparent" />
                    </div>
                  </div>

                  {/* Right Column: Menu Items Listing */}
                  <ul className="divide-y divide-[#C9A84C]/15 w-full">
                    {cat.items.map((it) => (
                      <li
                        key={it.name}
                        data-testid={`menu-item-${cat.id}-${it.name.replace(/\s+/g, "-").toLowerCase()}`}
                        className="py-6 flex items-start justify-between gap-6"
                      >
                        <div className="flex-1">
                          <div className="flex items-baseline gap-3 flex-wrap">
                            <h3 className="font-display text-xl md:text-2xl text-[#F5F0E8] font-semibold">
                              {it.name}
                            </h3>
                            <span className="flex-1 h-[1px] bg-[#C9A84C]/20 mt-2 hidden sm:block" />
                          </div>
                          <p className="mt-2 text-[#F5F0E8]/65 text-sm md:text-base leading-relaxed max-w-xl">
                            {it.desc}
                          </p>
                        </div>
                        <div className="font-display text-xl md:text-2xl font-bold text-[#C9A84C] whitespace-nowrap">
                          ₹{it.price}
                        </div>
                      </li>
                    ))}
                  </ul>

                </div>
              </Reveal>
            </section>
          ))}
        </div>

      </div>
    </section>
  );
}
