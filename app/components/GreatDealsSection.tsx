"use client";

import { useEffect, useRef, useState } from "react";

type GreatDealsSectionProps = {
  loaded: boolean;
};

export default function GreatDealsSection({ loaded }: GreatDealsSectionProps) {
  const [hovered, setHovered] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  // Number of cards in the visible stack.
  const totalCards = 3;

  useEffect(() => {
    // handled below with refs so we can pause on hover
  }, []);

  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    // Pause auto-slide while hovering the top card
    if (hovered) {
      if (intervalRef.current) clearInterval(intervalRef.current);
      intervalRef.current = null;
      return;
    }

    intervalRef.current = setInterval(() => {
      setIsAnimating(true);

      timeoutRef.current = setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % totalCards);
        setIsAnimating(false);
      }, 700); // match animation duration
    }, 5000);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      intervalRef.current = null;
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    };
  }, [hovered, totalCards]);

  const getCardBgClass = (variant: number) => {
    if (variant === 0) return "bg-[#111]"; // black
    if (variant === 1) return "bg-[#e91e8c]"; // pink
    return "bg-[#b85c52]"; // brown
  };

  const CardContent = ({
    variant,
    enableHover = false,
    className = "",
  }: {
    variant: number;
    enableHover?: boolean;
    className?: string;
  }) => (
    <div
      onMouseEnter={enableHover ? () => setHovered(true) : undefined}
      onMouseLeave={enableHover ? () => setHovered(false) : undefined}
      className={`h-[360px] rounded-[22px] flex items-center justify-center cursor-pointer shadow-[0_20px_60px_rgba(0,0,0,0.35)] transform ${
        hovered ? "scale-[1.015]" : "scale-100"
      } transition-transform duration-300 ${getCardBgClass(variant)} ${className}`}
    >
      <div
        className={`w-20 h-20 rounded-full border-[3.5px] border-white flex items-center justify-center transition-transform ${
          hovered ? "scale-[1.08]" : "scale-100"
        }`}
      >
        <svg
          width="28"
          height="28"
          viewBox="0 0 24 24"
          fill="white"
          className="ml-1"
        >
          <polygon points="5,3 19,12 5,21" />
        </svg>
      </div>
    </div>
  );

  return (
    <section
      className={`px-8 pb-[80px] max-w-[860px] mx-auto ${
        loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
      } transition-all duration-700 delay-300`}
    >
      <h2 className="text-[22px] font-bold text-[#111] mb-7 -tracking-[0.02em]">
        Great Deals
      </h2>

      <div className="relative w-full pb-[52px] pr-6">
        {/* Stacked cards */}
        <div className="relative z-10 h-[360px]">
          {/* Bottom card (third in sequence) */}
          <div className="absolute inset-0 scale-[0.9] -translate-x-6 translate-y-6 -rotate-6 opacity-55 pointer-events-none">
            <CardContent variant={(currentIndex + 2) % totalCards} />
          </div>

          {/* Middle card (next in sequence) */}
          <div className="absolute inset-0 scale-[0.96] -translate-x-3 translate-y-3 -rotate-3 opacity-80 pointer-events-none">
            <CardContent variant={(currentIndex + 1) % totalCards} />
          </div>

          {/* Top card (current) sliding only to the left */}
          <div
            className={`absolute inset-0 -rotate-1 transition-all duration-700 ${
              isAnimating
                ? "-translate-x-[120%] opacity-0"
                : "translate-x-0 opacity-100"
            }`}
          >
            <CardContent variant={currentIndex} enableHover />
          </div>
        </div>
      </div>
    </section>
  );
}

