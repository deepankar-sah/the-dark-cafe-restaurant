import React from "react";
import MenuSection from "@/components/MenuSection";
import { MENU } from "@/data/menu";

/**
 * Menu page component shell for The Dark Cafe website.
 * Renders the shared, interactive MenuSection component and injects JSON-LD Menu Schema markup.
 */
export default function Menu(): React.JSX.Element {
  const menuJsonLd = {
    "@context": "https://schema.org",
    "@type": "Menu",
    "name": "The Dark Cafe Menu",
    "mainEntityOfPage": "https://thedarkcafe.com/menu",
    "inLanguage": "en",
    "hasMenuSection": MENU.map((cat) => ({
      "@type": "MenuSection",
      "name": cat.title,
      "description": cat.blurb,
      "hasMenuItem": cat.items.map((it) => ({
        "@type": "MenuItem",
        "name": it.name,
        "description": it.desc,
        "offers": {
          "@type": "Offer",
          "price": String(it.price),
          "priceCurrency": "INR"
        }
      }))
    }))
  };

  return (
    <div data-testid="menu-page" className="pt-20 bg-background w-full">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(menuJsonLd) }}
      />
      <MenuSection />
    </div>
  );
}
