"use client";

import Image from "next/image";
import Link from "next/link";

export type Technician = {
  id: string;
  name: string;
  role: string;
  image: string;
  rating: number;
  reviews: number;
  experience: string;
  description: string;
  availability: string;
  topRated?: boolean;
};

type Props = {
  technician: Technician;
};

export default function TechnicianCard({ technician }: Props) {
  return (
    <article className="flex flex-col flex-shrink-0 w-[min(100%,320px)] sm:w-[320px] bg-white rounded-[24px] p-4 shadow-[0_2px_16px_rgba(0,0,0,0.08)]">
      <div className="relative w-24 h-24 mx-auto rounded-full overflow-hidden bg-gray-100">
        <Image
          src={technician.image}
          alt={technician.name}
          fill
          className="object-cover"
          sizes="96px"
        />
      </div>

      <div className="mt-4 text-center flex-1 flex flex-col">
        <div className="flex justify-center items-center">
          <h3 className="text-lg font-bold text-black">
            {technician.name}
          </h3>
          {technician.topRated && (
            <span className="ml-2 px-2 py-0.5 text-[10px] font-semibold uppercase bg-pink-100 text-pink-700 rounded-full">
              Top&nbsp;Rated
            </span>
          )}
        </div>

        <p className="text-sm text-gray-500 mb-2">{technician.role}</p>

        <div className="flex items-center justify-center text-sm text-gray-600 gap-1 mb-1">
          <svg
            className="w-4 h-4 text-yellow-400"
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.293a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.293c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.176 0l-2.8 2.034c-.784.57-1.84-.197-1.54-1.118l1.07-3.293a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.462a1 1 0 00.95-.69l1.07-3.293z" />
          </svg>
          <span>{technician.rating.toFixed(1)}</span>
          <span className="text-gray-400">({technician.reviews})</span>
          <span className="mx-1">·</span>
          <span>{technician.experience}</span>
        </div>

        <p className="text-xs text-gray-500 flex-1 mb-3">
          {technician.description}
        </p>

        <div className="text-xs text-green-600 mb-3 flex items-center justify-center gap-1">
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 13l4 4L19 7"
            />
          </svg>
          <span>{technician.availability}</span>
        </div>

        <Link
          href={`/technicians/${technician.id}/time`}
          className="block mx-auto px-6 py-2 rounded-md bg-[#C8326B] text-white font-semibold text-[15px] lowercase hover:bg-[#b02a5c] transition-all duration-200"
        >
          View Schedule
        </Link>
      </div>
    </article>
  );
}
