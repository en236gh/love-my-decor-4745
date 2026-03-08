"use client";

import type { CSSProperties } from "react";

type CollaboratorsSectionProps = {
  loaded: boolean;
};

const COLLABS = [
  { name: "Google",  color: "from-pink-500 to-rose-400",     pos: { top: "8%",    left: "4%" } },
  { name: "React",   color: "from-sky-500 to-cyan-400",      pos: { top: "6%",    left: "22%" } },
  { name: "Wix",     color: "from-violet-500 to-purple-400", pos: { top: "4%",    left: "44%" } },
  { name: "Apple",   color: "from-slate-600 to-slate-400",   pos: { top: "12%",   right: "18%" } },
  { name: "Notion",  color: "from-gray-700 to-gray-500",     pos: { top: "8%",    right: "4%" } },
  { name: "Webflow", color: "from-indigo-500 to-blue-400",   pos: { top: "38%",   left: "2%" } },
  { name: "Figma",   color: "from-orange-500 to-pink-400",   pos: { top: "44%",   left: "16%" } },
  { name: "Android", color: "from-emerald-500 to-lime-400",  pos: { top: "40%",   right: "10%" } },
  { name: "Framer",  color: "from-blue-500 to-sky-400",      pos: { top: "36%",   right: "2%" } },
  { name: "WP",      color: "from-blue-700 to-blue-500",     pos: { bottom: "14%", left: "4%" } },
  { name: "AE",      color: "from-purple-700 to-indigo-500", pos: { bottom: "16%", right: "8%" } },
  { name: "Vercel",  color: "from-gray-800 to-gray-600",     pos: { bottom: "8%", left: "20%" } },
];

export default function CollaboratorsSection({ loaded }: CollaboratorsSectionProps) {
  return (
    <section
      className={`pb-[80px] ${
        loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
      } transition-all duration-700 delay-700`}
    >
      <style>{`
        @keyframes float-bob {
          0%, 100% { transform: translateY(0px); }
          50%       { transform: translateY(-14px); }
        }
        @keyframes logo-breathe {
          0%, 100% { transform: scale(1);    filter: drop-shadow(0 12px 48px rgba(99,102,241,0.22)); }
          50%       { transform: scale(1.03); filter: drop-shadow(0 20px 64px rgba(99,102,241,0.38)); }
        }
        .collab-pill {
          animation: float-bob var(--dur) ease-in-out infinite;
          animation-delay: var(--delay);
        }
      `}</style>

      {/* Header */}
      <div className="px-8 max-w-[860px] mx-auto text-center mb-10">
        <h2 className="text-[22px] font-bold text-[#111] mb-2 -tracking-[0.02em]">
          Our Collaborators
        </h2>
        <p className="text-[15px] text-gray-500">
          Brands and platforms we love working with.
        </p>
      </div>

      {/* Stage */}
      <div className="relative w-full h-[600px] max-w-6xl mx-auto">

        {/* Giant center logo */}
        <img
          src="/Logo.svg"
          alt="NailTech logo"
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
          style={{
            width: 280,
            height: 280,
            zIndex: 10,
          }}
        />

        {/* Floating collab pills */}
        {COLLABS.map((collab, i) => {
          const dur = 3 + (i % 5) * 0.6;
          const delay = -(i * 0.45);

          return (
            <div
              key={`${collab.name}-${i}`}
              className="collab-pill absolute"
              style={
                {
                  ...collab.pos,
                  "--dur": `${dur}s`,
                  "--delay": `${delay}s`,
                  zIndex: 5,
                } as unknown as CSSProperties
              }
            >
              <span
                className={`inline-flex items-center px-5 py-2.5 rounded-full bg-gradient-to-tr ${collab.color} text-white text-sm font-semibold shadow-xl shadow-black/10 whitespace-nowrap select-none`}
              >
                {collab.name}
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}