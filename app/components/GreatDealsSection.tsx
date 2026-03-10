"use client";

import { useRef, useState } from "react";

const DEALS = [
  {
    image: "/360_F_305994968_PvVpaCqstAqnpV6NOoUbgY39aNdIOaae.jpg",
    save: "K40",
    discount: "25% Off",
  },
  {
    image: "/Acrylicfinal-edbb8f27de244f009084056edd62709d.jpg",
    save: "K30",
    discount: "20% Off",
  },
  {
    image: "/images.jpg",
    save: "K50",
    discount: "30% Off",
  },
  {
    image: "/istockphoto-1461739328-612x612.jpg",
    save: "K25",
    discount: "15% Off",
  },
];

type GreatDealsSectionProps = {
  loaded: boolean;
};

export default function GreatDealsSection({ loaded }: GreatDealsSectionProps) {
  
  const scrollDown = () => {
    window.scrollBy({
      top: window.innerHeight,
      behavior: "smooth",
    });
  };

  const [cards, setCards] = useState(DEALS);
  const [dragX, setDragX] = useState(0);
  const [leaveDir, setLeaveDir] = useState<"left" | "right" | null>(null);
  const [hasInteracted, setHasInteracted] = useState(false);

  const startX = useRef<number | null>(null);

  const handleMouseDown = (e: React.MouseEvent) => {
    if (e.button !== 0) return;
    startX.current = e.clientX;

    if (!hasInteracted) setHasInteracted(true);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (startX.current === null) return;
    const diff = e.clientX - startX.current;
    setDragX(diff);
  };

  const handleMouseUp = () => {
    if (startX.current === null) return;

    const threshold = 80;

    if (dragX < -threshold) {
      setLeaveDir("left");
    } else if (dragX > threshold) {
      setLeaveDir("right");
    } else {
      setDragX(0);
      startX.current = null;
      return;
    }

    setTimeout(() => {
      setCards((prev) => {
        const next = [...prev];
        const first = next.shift();
        if (first) next.push(first);
        return next;
      });

      setDragX(0);
      setLeaveDir(null);
    }, 300);

    startX.current = null;
  };

  return (
    <section
      className={`relativepx-8 pb-[80px] max-w-[860px] mx-auto ${
        loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
      } transition-all duration-700 delay-300`}
    >
      <h2 className="text-[22px] font-bold text-[#111] mb-7 -tracking-[0.02em]">
        Great Deals
      </h2>

      <div
        className="relative h-[360px] w-full flex items-center justify-center"
        onContextMenu={(e) => e.preventDefault()}
      >
        {/* VISIBLE SWIPE PROMPT */}
        {!hasInteracted && (
          <div className="absolute inset-0 flex flex-col items-center justify-center z-20 pointer-events-none">
            <p className="text-white text-2xl font-bold mb-4 animate-bounce">
              Swipe Cards 

              ←        →      
            </p>
            <div className="flex gap-6">
              <div className="w-10 h-10 border-b-4 border-r-4 border-white rotate-138 animate-bounce"></div>
              <div className="w-10 h-10 border-b-4 border-r-4 border-white -rotate-45 animate-bounce"></div>
            </div>
          </div>
        )}

        {cards.slice(0, 3).map((deal, i) => {
          const isTop = i === 0;

          return (
            <div
              key={deal.image}
              onMouseDown={isTop ? handleMouseDown : undefined}
              onMouseMove={isTop ? handleMouseMove : undefined}
              onMouseUp={isTop ? handleMouseUp : undefined}
              onMouseLeave={isTop ? handleMouseUp : undefined}
              style={{
                backgroundImage: `url(${deal.image})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                transform: isTop
                  ? leaveDir === "left"
                    ? "translateX(-130%) rotate(-15deg)"
                    : leaveDir === "right"
                    ? "translateX(130%) rotate(15deg)"
                    : `translateX(${dragX}px) rotate(${dragX * 0.05}deg)`
                  : `scale(${1 - i * 0.05}) translateY(${i * 12}px)`,
                zIndex: 10 - i,
              }}
              className="absolute w-full h-[360px] rounded-[22px] shadow-[0_20px_60px_rgba(0,0,0,0.35)] transition-transform duration-300 cursor-grab active:cursor-grabbing overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent"></div>

              <div className="absolute inset-0 flex items-end justify-between p-8">
                <div className="text-white">
                  <p className="text-[34px] font-light tracking-tight">Save</p>
                  <p className="text-[48px] font-bold leading-none">{deal.save}</p>
                </div>

                <div className="bg-red-500 text-white px-4 py-2 rounded-xl font-semibold text-[18px] shadow-md">
                  {deal.discount}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
    
  );
}