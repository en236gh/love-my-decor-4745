"use client";

import { useState } from "react";
import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import TechnicianCard, { Technician } from "@/app/components/TechnicianCard";
import Link from "next/link";

// constants moved to shared module
import { TECHNICIANS, CATEGORIES } from "@/app/lib/technicians";

export default function TechniciansPage() {
  const [category, setCategory] = useState(CATEGORIES[0]);

  const filtered =
    category === "All"
      ? TECHNICIANS
      : TECHNICIANS.filter((t) => {
          switch (category) {
            case "Gel Specialists":
              return t.role.toLowerCase().includes("gel");
            case "Acrylic Artists":
              return t.role.toLowerCase().includes("acrylic");
            case "Nail Art":
              return t.role.toLowerCase().includes("nail art");
            default:
              return true;
          }
        });

  return (
    <div className="min-h-screen bg-white font-sans">
      <Navbar />

      <main className="pb-20 px-6 sm:px-8 md:px-10">
        {/* step indicator */}
        <header className="pt-8 pb-4">
          <div className="text-xs font-medium uppercase text-gray-500">
            Step 2 of 3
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
              <div className="w-6 h-6 bg-[#C8326B] rounded-full flex items-center justify-center text-white text-[10px]">
                T
              </div>
              <span className="text-sm font-semibold">Technician</span>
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
            Technician Selection
          </div>
        </header>

        {/* heading */}
        <h1 className="text-3xl font-bold text-[#111] mb-2">
          Choose Your Technician
        </h1>
        <p className="text-gray-600 mb-6">
          Select the expert nail technician you would like for your
          appointment. Each artist brings their unique style and expertise.
        </p>

        {/* filters */}
        <div className="flex flex-wrap gap-2 mb-10">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                category === cat
                  ? "bg-[#C8326B] text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
              onClick={() => setCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
          {filtered.map((tech) => (
            <TechnicianCard key={tech.id} technician={tech} />
          ))}
        </div>

        {/* footer nav */}
        <div className="flex items-center justify-between text-sm text-gray-600">
          <Link href="/services" className="hover:underline">
            &larr; Back to Services
          </Link>

          <div className="flex items-center gap-1">
            <span className="w-2.5 h-2.5 rounded-full bg-gray-300" />
            <span className="w-2.5 h-2.5 rounded-full bg-gray-300" />
            <span className="w-2.5 h-2.5 rounded-full bg-gray-400" />
          </div>

          <div>Showing {filtered.length} of {TECHNICIANS.length} Technicians</div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
