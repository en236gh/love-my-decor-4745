"use client";

type SocialIcon = {
  src: string;
  alt: string;
};

const SOCIAL_ICONS: SocialIcon[] = [
  { src: "/facebook.svg", alt: "Facebook" },
  { src: "/twitter.svg", alt: "Twitter" },
  { src: "/instagram.svg", alt: "Instagram" },
  { src: "/linkedin.svg", alt: "LinkedIn" },
  { src: "/google.svg", alt: "Google" },
  { src: "/Whatsapp.svg", alt: "WhatsApp" },
];

export default function Footer() {
  return (
    <footer className="relative bg-black text-white min-h-[340px] md:min-h-[380px]">
      <div className="relative mx-auto flex w-full max-w-6xl flex-col items-center px-6 py-16 md:px-10 md:py-24 lg:px-12 lg:py-28 min-h-[340px] md:min-h-[380px]">
        {/* Center title */}
        <h2 className="text-center text-[26px] md:text-[32px] lg:text-[36px] font-semibold tracking-[-0.04em]">
          Have A Great Day
        </h2>

        {/* Social icons right-center */}
        <div className="absolute inset-y-0 right-8 flex flex-col items-center justify-center gap-4 md:gap-5">
          {SOCIAL_ICONS.map((icon) => (
            <button
              key={icon.alt}
              type="button"
              className="rounded-full p-0 outline-none transition-transform hover:scale-[1.05] focus-visible:scale-[1.05]"
              aria-label={icon.alt}
            >
              <img
                src={icon.src}
                alt={icon.alt}
                className="h-6 w-6 md:h-7 md:w-7"
              />
            </button>
          ))}
        </div>
      </div>

      {/* Brand + Copyright — outside the max-w container, pinned to footer corner */}
      <div className="pointer-events-none absolute bottom-0 left-0 flex flex-col gap-0 p-4">
        <div className="flex items-center">
          <img
            src="/Logo.svg"
            alt="NailTech logo"
            className="h-10 w-10 md:h-12 md:w-12"
          />
          <span className="bg-gradient-to-r from-pink-400 to-rose-500 bg-clip-text text-[18px] md:text-[20px] font-semibold text-transparent">
            NailTech
          </span>
        </div>
        <p className="text-[11px] md:text-xs text-white/60 pl-1">
          © 2026 NailTech. All rights reserved.
        </p>
      </div>
    </footer>
  );
}