import { Technician } from "@/app/components/TechnicianCard";

export const TECHNICIANS: Technician[] = [
  {
    id: "1",
    name: "Sarah Jenkins",
    role: "Gel Specialist",
    image: "/Acrylicfinal-edbb8f27de244f009084056edd62709d.jpg",
    rating: 4.9,
    reviews: 128,
    experience: "5 years exp.",
    description:
      "Expert in structured gel and detailed hand‑painted nail art. Specializes in minimalist and modern aesthetics.",
    availability: "Available today",
    topRated: true,
  },
  {
    id: "2",
    name: "Elena Rossi",
    role: "Acrylic Artist",
    image: "/360_F_305994968_PvVpaCqstAqnpV6NOoUbgY39aNdIOaae.jpg",
    rating: 4.8,
    reviews: 96,
    experience: "7 years exp.",
    description:
      "Master of sculpted acrylic extensions and 3D floral designs. Known for impeccable shaping and durability.",
    availability: "Available today",
  },
  {
    id: "3",
    name: "Maya Chen",
    role: "Nail Art Specialist",
    image: "/istockphoto-1461739328-612x612.jpg",
    rating: 5.0,
    reviews: 210,
    experience: "4 years exp.",
    description:
      "Award‑winning nail artist. From intricate character art to avant‑garde textures, Maya turns every nail into a canvas.",
    availability: "Available tomorrow",
    topRated: true,
  },
  {
    id: "4",
    name: "Sofia Mendez",
    role: "Classic Manicure",
    image: "/Acrylicfinal-edbb8f27de244f009084056edd62709d.jpg",
    rating: 4.7,
    reviews: 72,
    experience: "3 years exp.",
    description:
      "Passionate about nail health and restoration. Perfect for those seeking a natural look and superior cuticle care.",
    availability: "Available today",
  },
  {
    id: "5",
    name: "James Wilson",
    role: "Extension Expert",
    image: "/360_F_305994968_PvVpaCqstAqnpV6NOoUbgY39aNdIOaae.jpg",
    rating: 4.9,
    reviews: 154,
    experience: "8 years exp.",
    description:
      "Specializes in hybrid gel extensions and long‑wear pedicures. Focuses on structure and anatomical nail correction.",
    availability: "Next Monday",
  },
  {
    id: "6",
    name: "Aisha Taylor",
    role: "Color Specialist",
    image: "/istockphoto-1461739328-612x612.jpg",
    rating: 4.8,
    reviews: 88,
    experience: "6 years exp.",
    description:
      "The go‑to artist for ombré transitions and complex color theories. Loves experimenting with chrome and magnetic pigments.",
    availability: "Available today",
  },
];

export const CATEGORIES = [
  "All",
  "Gel Specialists",
  "Acrylic Artists",
  "Nail Art",
];

export function getTechnicianById(id: string) {
  return TECHNICIANS.find((t) => t.id === id);
}
