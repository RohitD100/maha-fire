
import Navbar from "@/components/Navbar";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Contact Us | Maha Fire & Safety Solutions",
  description:
    "Contact Maha Fire & Safety Solutions for fire protection systems, industrial safety, fire audits, consultancy and maintenance services.",
};

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <Contact />
      <Footer />
    </>
  );
}
