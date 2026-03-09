"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_ITEMS: { label: string; href: string }[] = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Technicians", href: "/technicians" },
  { label: "About", href: "/about" },
];

export default function Navbar() {
  const pathname = usePathname();
  return (
    <nav className="relative flex items-center justify-center py-5 px-8">
      <Link href="/" className="absolute left-8 flex items-center">
        <img
          src="/Logo.svg"
          alt="Logo"
          className="w-32 h-32 md:w-40 md:h-40"
        />
      </Link>

      <div className="flex items-center gap-4">
        {NAV_ITEMS.map(({ label, href }) => {
          const isActive =
            href === "/"
              ? pathname === "/"
              : pathname.startsWith(href);
          return (
            <Link
              key={label}
              href={href}
              className={`px-6 py-2 rounded-full text-[15px] transition-colors duration-200 ${
                isActive
                  ? "bg-gray-300 text-white font-semibold shadow-sm"
                  : "bg-transparent text-gray-500 font-normal hover:bg-gray-100 hover:text-gray-900"
              }`}
            >
              {label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

