"use client";

import { useState, useEffect, useRef } from "react";
import Navbar from "@/app/components/Navbar";
import HeroTitle from "@/app/components/HeroTitle";
import GreatDealsSection from "@/app/components/GreatDealsSection";
import HighlightsSection from "@/app/components/HighlightsSection";
import CollaboratorsSection from "@/app/components/CollaboratorsSection";
import Footer from "@/app/components/Footer";
import Spline from '@splinetool/react-spline';

export default function NailTechPage() {
  const [loaded, setLoaded] = useState(false);
  const heroRef = useRef<HTMLDivElement>(null);
  const dealsRef = useRef<HTMLDivElement>(null);
  const highlightsRef = useRef<HTMLDivElement>(null);
  const collaboratorsRef = useRef<HTMLDivElement>(null);
  const splineRef = useRef<HTMLDivElement>(null);
  const footerRef = useRef<HTMLDivElement>(null);

  const [atBottom, setAtBottom] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 50);
    return () => clearTimeout(t);
  }, []);

  const sections = [
    heroRef,
    dealsRef,
    highlightsRef,
    collaboratorsRef,
    splineRef,
    footerRef,
  ];

  const scrollToNext = () => {
    if (atBottom) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    for (const ref of sections) {
      const el = ref.current;
      if (!el) continue;
      const top = el.getBoundingClientRect().top + window.scrollY;
      if (top > window.scrollY + 10) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      const footer = footerRef.current;
      if (!footer) return;
      const footerTop = footer.getBoundingClientRect().top;
      setAtBottom(footerTop <= window.innerHeight);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      className={`min-h-screen bg-white font-sans ${
        loaded ? "opacity-100" : "opacity-0"
      } transition-opacity duration-600`}
    >
      <Navbar />

      <div ref={heroRef}>
        <HeroTitle loaded={loaded} />
      </div>

      <div ref={dealsRef}>
        <GreatDealsSection loaded={loaded} />
      </div>

      <div ref={highlightsRef}>
        <HighlightsSection loaded={loaded} />
      </div>

      <div ref={collaboratorsRef}>
        <CollaboratorsSection loaded={loaded} />
      </div>

      <div ref={splineRef} className="w-full h-[500px] relative">
        <Spline scene="https://prod.spline.design/P5PQbsmI-DycNPyi/scene.splinecode" />
      </div>

      <div ref={footerRef}>
        <Footer />
      </div>

      {/* Floating scroll button — flips up when at bottom */}
      <button
        onClick={scrollToNext}
        aria-label={atBottom ? "Scroll to top" : "Scroll to next section"}
        className="fixed bottom-8 right-8 z-50 p-0 m-0"
      >
        <svg
          className={`w-10 h-10 text-pink-600 animate-bounce transition-transform duration-500 ${
            atBottom ? "rotate-180" : "rotate-0"
          }`}
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </button>
    </div>
  );
}