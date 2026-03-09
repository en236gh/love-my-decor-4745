"use client";

import { useState, useRef, useEffect } from "react";
import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import ServiceCard, { type ServiceCardData } from "@/app/components/ServiceCard";

const POPULAR_SERVICES: ServiceCardData[] = [
  {
    image: "/Acrylicfinal-edbb8f27de244f009084056edd62709d.jpg",
    price: "K200",
    title: "Venue Decoration",
    description:
      "Transform your venue with stunning decorations, elegant draping, and ambient lighting",
  },
  {
    image: "/360_F_305994968_PvVpaCqstAqnpV6NOoUbgY39aNdIOaae.jpg",
    price: "K150",
    title: "Nail Art & Manicure",
    description:
      "Professional nail care with custom designs, gel polish, and lasting finishes",
  },
  {
    image: "/istockphoto-1461739328-612x612.jpg",
    price: "K180",
    title: "Bridal Nail Set",
    description:
      "Elegant bridal nail designs to complete your special day look",
  },
];

const RECOMMENDED_SERVICES: ServiceCardData[] = [
  {
    image: "/Acrylicfinal-edbb8f27de244f009084056edd62709d.jpg",
    price: "K200",
    title: "Venue Decoration",
    description:
      "Transform your venue with stunning decorations, elegant draping, and ambient lighting",
  },
  {
    image: "/360_F_305994968_PvVpaCqstAqnpV6NOoUbgY39aNdIOaae.jpg",
    price: "K150",
    title: "Nail Art & Manicure",
    description:
      "Professional nail care with custom designs, gel polish, and lasting finishes",
  },
  {
    image: "/istockphoto-1461739328-612x612.jpg",
    price: "K180",
    title: "Bridal Nail Set",
    description:
      "Elegant bridal nail designs to complete your special day look",
  },
];

const CARDS_PER_VIEW = 2;
const TOTAL_POPULAR = POPULAR_SERVICES.length;
const MAX_INDEX = Math.max(0, TOTAL_POPULAR - CARDS_PER_VIEW);

export default function ServicesPage() {
  const [popularIndex, setPopularIndex] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 50);
    return () => clearTimeout(t);
  }, []);

  const goNext = () => setPopularIndex((i) => (i >= MAX_INDEX ? 0 : i + 1));
  const goTo = (index: number) => setPopularIndex(Math.max(0, Math.min(index, MAX_INDEX)));

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const cardWidth = 340 + 24; // card width + gap
    el.scrollTo({ left: popularIndex * cardWidth, behavior: "smooth" });
  }, [popularIndex]);

  return (
    <div
      className={`min-h-screen bg-white font-sans ${
        loaded ? "opacity-100" : "opacity-0"
      } transition-opacity duration-600`}
    >
      <Navbar />

      <main className="pb-20">
        {/* step indicator */}
        <header className="pt-8 pb-4 px-6 sm:px-8 md:px-10">
          <div className="text-xs font-medium uppercase text-gray-500">
            Step 1 of 3
          </div>

          <div className="mt-3 flex items-center gap-4">
            {/* service */}
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-[#C8326B] rounded-full flex items-center justify-center text-white text-[10px]">
                S
              </div>
              <span className="text-sm font-semibold">Service</span>
            </div>
            <div className="flex-1 h-px bg-gray-200" />

            {/* technician */}
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-gray-200 rounded-full flex items-center justify-center text-gray-500 text-[10px]">
                T
              </div>
              <span className="text-sm font-semibold text-gray-500">Technician</span>
            </div>
            <div className="flex-1 h-px bg-gray-200" />

            {/* time */}
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-gray-200 rounded-full flex items-center justify-center text-gray-500 text-[10px]">
                ⏰
              </div>
              <span className="text-sm font-semibold text-gray-500">
                Time
              </span>
            </div>
          </div>

          <div className="mt-4 text-right text-sm text-gray-600">
            Service Selection
          </div>
        </header>
        {/* Popular */}
        <section
          className={`px-6 sm:px-8 md:px-10 pt-8 pb-12 ${
            loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
          } transition-all duration-700 delay-150`}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-[#111] -tracking-[0.02em] mb-6">
            Popular
          </h2>

          <div className="relative max-w-[100vw]">
            <div
              ref={scrollRef}
              className="flex gap-6 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-4 scrollbar-hide"
              style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
            >
              {POPULAR_SERVICES.map((service, i) => (
                <div key={i} className="snap-start">
                  <ServiceCard service={service} />
                </div>
              ))}
            </div>

          <button
  type="button"
  onClick={goNext}
  className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-24 w-64 h-32 flex items-center justify-center text-[#e91e8c] hover:text-[#d41478] transition-colors z-10 bg-transparent rounded-md"
  aria-label="Next"
>
  <svg width="120" height="120" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z" />
  </svg>
</button>
          </div>

          <div className="flex justify-center gap-2 mt-6">
            {Array.from({ length: TOTAL_POPULAR }).map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => goTo(i)}
                className={`w-2.5 h-2.5 rounded-full transition-colors ${
                  popularIndex === i ? "bg-gray-400" : "bg-gray-300/60 border border-gray-300"
                }`}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>
        </section>

        {/* Recommendations */}
        <section
          className={`px-6 sm:px-8 md:px-10 py-8 ${
            loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
          } transition-all duration-700 delay-300`}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-[#111] -tracking-[0.02em] mb-6">
            Recommendations
          </h2>

          <button
  type="button"
  onClick={goNext}
  className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-24 w-64 h-32 flex items-center justify-center text-[#e91e8c] hover:text-[#d41478] transition-colors z-10 bg-transparent rounded-md"
  aria-label="Next"
>
  <svg width="120" height="120" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z" />
  </svg>
</button>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-5xl">
            {RECOMMENDED_SERVICES.map((service, i) => (
              <ServiceCard key={i} service={service} />
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}