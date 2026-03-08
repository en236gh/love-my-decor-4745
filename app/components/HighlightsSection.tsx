"use client";

import Image from "next/image";

type HighlightsSectionProps = {
  loaded: boolean;
};

const GALLERY_IMAGES = [
  "/360_F_305994968_PvVpaCqstAqnpV6NOoUbgY39aNdIOaae.jpg",
  "/Acrylicfinal-edbb8f27de244f009084056edd62709d.jpg",
  "/images.jpg",
  "/istockphoto-1461739328-612x612.jpg",
];

/* Duplicate so each row strip loops seamlessly */
const STRIP_IMAGES = [...GALLERY_IMAGES, ...GALLERY_IMAGES];

const IMAGE_SIZE = 200;

function ScrollRow({
  images,
  direction,
  duration,
}: {
  images: string[];
  direction: "left" | "right";
  duration: number;
}) {
  return (
    <div className="overflow-hidden">
      <div
        className="flex gap-6 py-1"
        style={{
          width: "max-content",
          animation: `gallery-scroll${direction === "right" ? "-reverse" : ""} ${duration}s linear infinite`,
        }}
      >
        {images.map((src, i) => (
          <div
            key={`${src}-${i}`}
            className="relative flex-shrink-0 overflow-hidden rounded-xl bg-[#eee] shadow-sm border border-black/[0.06]"
            style={{ width: IMAGE_SIZE, height: IMAGE_SIZE }}
          >
            <Image
              src={src}
              alt=""
              width={IMAGE_SIZE}
              height={IMAGE_SIZE}
              className="object-cover w-full h-full"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function HighlightsSection({ loaded }: HighlightsSectionProps) {
  /* Row 2 uses reversed order for visual variety */
  const row2Images = [
    GALLERY_IMAGES[2],
    GALLERY_IMAGES[3],
    GALLERY_IMAGES[0],
    GALLERY_IMAGES[1],
    GALLERY_IMAGES[2],
    GALLERY_IMAGES[3],
    GALLERY_IMAGES[0],
    GALLERY_IMAGES[1],
  ];

  return (
    <section
      className={`pb-[90px] ${
        loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
      } transition-all duration-700 delay-500`}
    >
      {/* Heading stays aligned with Great Deals */}
      <div className="px-8 max-w-[860px] mx-auto">
        <h2 className="text-[22px] font-bold text-[#111] mb-1 -tracking-[0.02em]">
          Photo Gallery
        </h2>
        <p className="text-[15px] text-gray-500 mb-6">Community moments</p>
      </div>

      {/* Full-width scrolling rows (touch screen edges) */}
      <div className="relative w-full max-w-[100vw] mx-auto overflow-hidden px-4 sm:px-6 md:px-10">
        {/* Edge fades (LottieFiles-style) */}
        <div
          className="pointer-events-none absolute left-0 top-0 bottom-0 w-16 z-10 bg-gradient-to-r from-white to-transparent"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute right-0 top-0 bottom-0 w-16 z-10 bg-gradient-to-l from-white to-transparent"
          aria-hidden
        />

        <div className="flex flex-col gap-6">
          <ScrollRow images={STRIP_IMAGES} direction="left" duration={40} />
          <ScrollRow images={row2Images} direction="right" duration={45} />
          <ScrollRow images={STRIP_IMAGES} direction="left" duration={50} />
        </div>
      </div>
    </section>
  );
}
