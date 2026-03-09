"use client";

import { useState, useMemo } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import { getTechnicianById, TECHNICIANS } from "@/app/lib/technicians";
import { Technician } from "@/app/components/TechnicianCard";

// helper to build calendar days
function generateMonth(year: number, month: number) {
  const first = new Date(year, month, 1);
  const days: Array<Date | null> = [];
  const weekdayOfFirst = first.getDay();
  // fill nulls for previous month days
  for (let i = 0; i < weekdayOfFirst; i++) days.push(null);
  let d = new Date(year, month, 1);
  while (d.getMonth() === month) {
    days.push(new Date(d));
    d.setDate(d.getDate() + 1);
  }
  return days;
}

const TIME_SLOTS = {
  morning: ["09:00 AM", "09:30 AM", "10:00 AM", "11:30 AM"],
  afternoon: ["01:00 PM", "02:00 PM", "03:30 PM", "04:00 PM", "04:30 PM"],
  evening: ["05:30 PM", "06:00 PM", "06:30 PM"],
};

// dummy schedule - in real world would come from API
const BUSY: Record<string, string[]> = {
  // date in ISO short
  "2023-10-05": ["10:00 AM", "02:00 PM"],
  // more dates can be added here
};

export default function TimeSelectionPage() {
  const params = useParams();
  const router = useRouter();
  const techId = params.id as string;
  const technician = getTechnicianById(techId) as Technician | undefined;
  const [currentMonth, setCurrentMonth] = useState(() => {
    const now = new Date();
    return { year: now.getFullYear(), month: now.getMonth() };
  });
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);

  const days = useMemo(
    () => generateMonth(currentMonth.year, currentMonth.month),
    [currentMonth]
  );

  const busySlots = useMemo(() => {
    if (!selectedDate) return [];
    const key = selectedDate.toISOString().slice(0, 10);
    return BUSY[key] || [];
  }, [selectedDate]);

  if (!technician) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-lg">Technician not found.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white font-sans">
      <Navbar />
      <main className="pb-20 px-6 sm:px-8 md:px-10">
        {/* header similar to earlier step indicator */}
        <header className="pt-8 pb-4">
          <div className="text-xs font-medium uppercase text-gray-500">
            Step 3 of 4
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
              <div className="w-6 h-6 bg-[#C8326B] rounded-full flex items-center justify-center text-white text-[10px]">
                ⏰
              </div>
              <span className="text-sm font-semibold">Time</span>
            </div>
          </div>
          <div className="mt-4 text-right text-sm text-gray-600">
            Select a Time
          </div>
        </header>

        <h1 className="text-3xl font-bold text-[#111] mb-2">
          Choose a Time Slot
        </h1>
        <p className="text-gray-600 mb-6">
          Pick a date and time that works best for you with your selected
          technician.
        </p>

        <div className="flex flex-col lg:flex-row gap-10">
          {/* calendar */}
          <div className="w-full lg:w-1/3">
            <div className="flex items-center justify-between mb-2">
              <button
                onClick={() =>
                  setCurrentMonth((prev) => {
                    const m = prev.month - 1;
                    if (m < 0) return { year: prev.year - 1, month: 11 };
                    return { year: prev.year, month: m };
                  })
                }
                className="text-gray-500 hover:text-gray-700"
              >
                &lt;
              </button>
              <div className="text-lg font-semibold">
                {new Date(currentMonth.year, currentMonth.month).toLocaleString(
                  "default",
                  { month: "long", year: "numeric" }
                )}
              </div>
              <button
                onClick={() =>
                  setCurrentMonth((prev) => {
                    const m = prev.month + 1;
                    if (m > 11) return { year: prev.year + 1, month: 0 };
                    return { year: prev.year, month: m };
                  })
                }
                className="text-gray-500 hover:text-gray-700"
              >
                &gt;
              </button>
            </div>
            {/* technician mini profile */}
            <div className="mt-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full overflow-hidden bg-gray-100">
                <img
                  src={technician.image}
                  alt={technician.name}
                  className="object-cover w-full h-full"
                />
              </div>
              <div>
                <div className="text-sm font-semibold">
                  {technician.name}
                </div>
                <div className="text-xs text-gray-500">
                  {technician.role}
                </div>
              </div>
            </div>
            <div className="grid grid-cols-7 gap-1 text-center text-xs text-gray-500">
              {['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map((d) => (
                <div key={d} className="font-medium">
                  {d}
                </div>
              ))}
            </div>
            <div className="grid grid-cols-7 gap-1 text-center">
              {days.map((d,i) => {
                const isSelected =
                  d && selectedDate &&
                  d.toDateString() === selectedDate.toDateString();
                return (
                  <button
                    key={i}
                    disabled={!d}
                    onClick={() => d && setSelectedDate(d)}
                    className={`h-10 flex items-center justify-center rounded-full transition-colors duration-150 
                      ${isSelected ? 'bg-[#C8326B] text-white' : 'hover:bg-gray-200'}
                    `}
                  >
                    {d ? d.getDate() : ''}
                  </button>
                );
              })}
            </div>
          </div>

          {/* timeslots & schedule info */}
          <div className="flex-1">
            {selectedDate ? (
              <>
                <h2 className="text-xl font-semibold mb-3">
                  Available Slots on{' '}
                  {selectedDate.toLocaleDateString(undefined, {
                    weekday: 'short',
                    month: 'short',
                    day: 'numeric',
                  })}
                </h2>
                <div className="space-y-6">
                  {Object.entries(TIME_SLOTS).map(([period, slots]) => (
                    <div key={period}>
                      <div className="flex items-center gap-2 mb-2">
                        <span>
                          {period.charAt(0).toUpperCase() + period.slice(1)}
                          Slots
                        </span>
                        <svg
                          className="w-5 h-5 text-[#C8326B]"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M12 8v4l3 3"
                          />
                        </svg>
                      </div>
                      <div className="grid grid-cols-3 gap-3">
                        {slots.map((slot) => {
                          const taken = busySlots.includes(slot);
                          const isPicked = selectedTime === slot;
                          return (
                            <button
                              key={slot}
                              disabled={taken}
                              onClick={() => !taken && setSelectedTime(slot)}
                              className={`px-3 py-2 rounded-md text-sm transition-colors duration-150
                                ${taken ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : ''}
                                ${isPicked ? 'bg-[#C8326B] text-white' : 'bg-white hover:bg-gray-200'}
                              `}
                            >
                              {slot}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <p className="text-gray-500">Pick a date to see available times.</p>
            )}
          </div>
        </div>

        {/* footer summary */}
        <div className="mt-8 bg-white border-t border-gray-200 p-4 flex items-center justify-between">
          <div className="text-sm text-gray-600 space-y-1">
            <div>
              <strong>Date & Time: </strong>
              {selectedDate && selectedTime
                ? `${selectedDate.toLocaleDateString(undefined, {month:'short',day:'numeric'})} at ${selectedTime}`
                : 'None'}
            </div>
            <div>
              <strong>Technician: </strong>
              {technician.name}
            </div>
            <div>
              <strong>Service: </strong>Classic Gel Manicure
            </div>
          </div>
          <button
            disabled={!selectedDate || !selectedTime}
            className="px-6 py-2 rounded-md bg-[#C8326B] text-white font-semibold hover:bg-[#b02a5c] transition-colors duration-200 disabled:opacity-50"
          >
            Confirm Appointment &rarr;
          </button>
        </div>
      </main>
      <Footer />
    </div>
  );
}
