"use client";

import React, { useRef } from "react";
import { Star, MessageSquare } from "lucide-react";
import Reveal from "@/components/Reveal";

interface Review {
  name: string;
  role: string;
  rating: number;
  time: string;
  content: string;
}

const REVIEWS: Review[] = [
  {
    name: "Shubham Kumar",
    role: "Local Guide · 83 reviews",
    rating: 5,
    time: "8 months ago",
    content: "Visited around 2 AM to satisfy my midnight cravings. Ordered Paneer Tikka and Paneer Kadhai with Tandoori Roti, both dishes were absolutely delicious, especially the paneer, which was soft, fresh, and perfectly cooked."
  },
  {
    name: "Ruhi Roy",
    role: "Local Guide · 32 reviews",
    rating: 5,
    time: "3 years ago",
    content: "I went for birthday celebration, decorations were nice... We ordered chicken kassa, chicken kadahi, baby corn, naan, mushroom kadahi... All of them was tasty. Ambience was great. Staffs were good too. They have second floor for couples which is nice."
  },
  {
    name: "BIDHAN KUMAR",
    role: "Local Guide · 6 reviews",
    rating: 5,
    time: "4 months ago",
    content: "Food is so tasty and authentic... I like very much... and the most favourite part of this restaurant is that it is open till 3 AM, which is the best part for late night cravings."
  },
  {
    name: "Bihari Banni",
    role: "Local Guide · 72 reviews",
    rating: 5,
    time: "3 years ago",
    content: "Best for couples .. the place has private cabins and as the name suggests the upper section is dark too. The place is divided in two sections, the upper one is for couples and the lower one is for family or friends. The food taste is also amazing and price is great."
  },
  {
    name: "Jivan Jyoti",
    role: "Local Guide · 23 reviews",
    rating: 5,
    time: "3 years ago",
    content: "One of the best places to hangout in Patna! Enjoyed each moment. Delicious food, affordable price and spacious place. Great gesture by the owner."
  }
];

/**
 * ReviewsSection component.
 * Displays real user testimonials from Google Reviews in a sleek bento-grid card layout,
 * featuring gold star ratings and smooth hover scaling.
 */
export default function ReviewsSection(): React.JSX.Element {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <section
      ref={containerRef}
      id="reviews"
      className="py-24 px-6 md:px-16 w-full bg-background overflow-hidden relative scroll-mt-20"
    >
      <div className="max-w-[1200px] mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <Reveal>
            <div className="kicker flex items-center justify-center gap-2">
              <MessageSquare size={14} className="text-[#C9A84C]" />
              Guest Reviews
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="font-display text-4xl md:text-5xl font-bold mt-4 text-on-surface">
              Loved by Patna's <span style={{ color: "#C9A84C", fontStyle: "italic" }}>Late Night</span> Diners.
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-4 text-[#F5F0E8]/70 text-sm md:text-base leading-relaxed">
              With a 4.4 ★ rating and over 1,300+ reviews on Google, here is what our guests say about their dining experience.
            </p>
          </Reveal>
        </div>

        {/* Reviews Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {REVIEWS.map((r, i) => (
            <Reveal key={r.name} delay={i * 0.08}>
              <div 
                className="dc-card p-6 md:p-8 h-full flex flex-col justify-between hover:border-[#C9A84C]/45 transition-all duration-300 group"
              >
                <div>
                  {/* Star Rating Row */}
                  <div className="flex gap-1 mb-4 text-[#C9A84C]">
                    {[...Array(r.rating)].map((_, idx) => (
                      <Star key={idx} size={16} fill="#C9A84C" />
                    ))}
                  </div>

                  {/* Review Text */}
                  <p className="text-[#F5F0E8]/80 text-sm md:text-base leading-relaxed italic font-sans mb-6">
                    &ldquo;{r.content}&rdquo;
                  </p>
                </div>

                {/* Author Info */}
                <div className="border-t border-[#C9A84C]/10 pt-4 flex items-center justify-between">
                  <div>
                    <h4 className="font-display text-base md:text-lg font-bold text-[#F5F0E8] group-hover:text-[#C9A84C] transition-colors">
                      {r.name}
                    </h4>
                    <span className="text-xs text-[#F5F0E8]/50 block mt-0.5 font-sans">
                      {r.role}
                    </span>
                  </div>
                  <span className="text-xs text-[#C9A84C]/60 font-semibold font-sans whitespace-nowrap">
                    {r.time}
                  </span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
