"use client";

import Image from "next/image";
import Link from "next/link";

export type ServiceCardData = {
  image: string;
  price: string;
  title: string;
  description: string;
};

type ServiceCardProps = {
  service: ServiceCardData;
};

export default function ServiceCard({ service }: ServiceCardProps) {
  return (
    <article className="flex flex-col flex-shrink-0 w-[min(100%,340px)] sm:w-[340px] bg-white rounded-[24px] p-3 shadow-[0_2px_16px_rgba(0,0,0,0.08)]">
      {/* Large rounded image */}
      <div className="relative w-full aspect-[4/3] bg-gray-100 rounded-[16px] overflow-hidden">
        <Image
          src={service.image}
          alt=""
          fill
          className="object-cover"
          sizes="340px"
        />
      </div>

      {/* Content below image */}
      <div className="mt-4 flex flex-col flex-1 px-1">
        <p className="text-[40px] font-extrabold text-black leading-none mb-1 tracking-tight">
          {service.price}
        </p>
        <h3 className="text-[15px] font-bold text-black mb-1">
          {service.title}
        </h3>
        <p className="text-[13px] text-gray-500 font-normal leading-snug mb-5 flex-1">
          {service.description}
        </p>
        <Link
          href="/technicians"
          className="block mx-auto px-8 py-3 rounded-md bg-[#C8326B] text-white font-semibold text-[15px] lowercase hover:bg-[#b02a5c] transition-all duration-200 text-center"
        >
          book now
        </Link>
      </div>
    </article>
  );
}