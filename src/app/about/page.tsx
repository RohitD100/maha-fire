import type { Metadata } from "next";
import About from "@/components/About";

export const metadata: Metadata = {
  title: "About Us | Maha Fire & Safety Solutions",
  description:
    "Learn about Maha Fire & Safety Solutions, established in 2009. Discover our commitment to fire protection, industrial safety, engineering and consultancy.",
};

export default function AboutPage() {
  return (
    <>
      <About />
    </>
  );
}
