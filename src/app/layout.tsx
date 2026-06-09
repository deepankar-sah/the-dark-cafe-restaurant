import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";

// Configure Playfair Display font for display and headings
const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  weight: ["400", "600", "700"],
  style: ["normal", "italic"],
});

// Configure Inter font for body text and functional UI labels
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600", "700"],
});

/**
 * Metadata configuration for superior SEO coverage.
 * Tailored copy targets Patna foodies, midnight cravings, and fine dining.
 */
export const metadata: Metadata = {
  title: "The Dark Cafe & Restaurant | Patna's Best Late Night Dining (Open Till 3 AM)",
  description: "Experience Patna's first premium multi-cuisine restaurant open till 3 AM. Indulge in sizzling grills, Tandoori starters, curries, and drinks on Fraser Road. Intimate couple spaces, family dining, and smoker zones.",
  keywords: [
    "The Dark Cafe Patna",
    "restaurants in Patna",
    "late night food Patna",
    "open till 3 am restaurant Patna",
    "Fraser road cafe",
    "Patna multi cuisine dining",
    "couple dining Patna",
    "family restaurant Fraser road",
    "best tandoori Patna",
  ],
  openGraph: {
    title: "The Dark Cafe & Restaurant - Where the Night Gets Tastier",
    description: "Open till 3 AM daily. Indulge in premium multi-cuisine dining with couple and family seating zones on Fraser Road, Patna.",
    type: "website",
    locale: "en_IN",
    siteName: "The Dark Cafe & Restaurant",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

/**
 * Root layout that wraps all pages.
 * Integrates navbar, footer, custom google fonts, and material icons.
 */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>): React.JSX.Element {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable} h-full antialiased dark`}>
      <head>
        {/* Load Material Symbols Outlined font from Google APIs */}
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col bg-background text-on-background relative select-none">
        <Navbar />
        {/* Main Content wrapper */}
        <main className="flex-grow relative z-10 w-full">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
