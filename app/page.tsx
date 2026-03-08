"use client";

import { useState, useEffect } from "react";
import Navbar from "@/app/components/Navbar";
import HeroTitle from "@/app/components/HeroTitle";
import GreatDealsSection from "@/app/components/GreatDealsSection";
import HighlightsSection from "@/app/components/HighlightsSection";
import CollaboratorsSection from "@/app/components/CollaboratorsSection";
import Footer from "@/app/components/Footer";

export default function NailTechPage() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 50);
    return () => clearTimeout(t);
  }, []);

  return (
    <div
      className={`min-h-screen bg-white font-sans ${
        loaded ? "opacity-100" : "opacity-0"
      } transition-opacity duration-600`}
    >
      <Navbar />
      <HeroTitle loaded={loaded} />
      <GreatDealsSection loaded={loaded} />
      <HighlightsSection loaded={loaded} />
      <CollaboratorsSection loaded={loaded} />
      <Footer />
    </div>
  );
}