import type { Metadata } from "next";
import About from "@/components/About";
import HowWeWork from "@/components/HowWeWork";
import OurClients from "@/components/OurClients";

export const metadata: Metadata = {
  title: "About Us - Fire Safety Experts in Maharashtra",
  description:
    "Discover Maha Fire & Safety Solutions, established in 2009, providing industrial fire protection and safety services.",
  alternates: {
    canonical: "/about",
  },
};

export default function AboutPage() {
  return (
    <>
      <About />
      <HowWeWork/>
      <OurClients/>
    </>
  );
}
