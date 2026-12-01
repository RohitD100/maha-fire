
import Image from "next/image";
import Link from "next/link";

import {
  ArrowUpRight,
  Phone,
  Mail,
  MapPin,
} from "lucide-react";

import {
  SiFacebook,
  SiInstagram,
} from "@icons-pack/react-simple-icons";

const quickLinks = [
  ["Home", "/"],
  ["About Us", "/about"],
  ["Services", "/services"],
  ["Projects", "/#projects"],
  ["Contact", "/#contact"],
];

const services = [
  "Fire Protection Systems",
  "Industrial Piping Solutions",
  "Design & Consultancy",
  "Fire Protection System AMC",
  "Industrial Safety Products",
];

export default function Footer() {
  return (
    <footer className="footer" id="about">
      <div className="footer-container">
        <div className="footer-top">

          {/* Company Information */}
          <div className="footer-brand">
            <Image
              src="/images/logo.png"
              alt="Maha Fire & Safety Solutions"
              width={190}
              height={65}
            />

            <p>
              Everything About Fire & Safety.
              Delivering reliable fire protection
              and industrial safety solutions to
              protect what matters most.
            </p>

            {/* Social Media */}
            <div className="social-links">
              <a
                href="https://www.facebook.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
              >
                <SiFacebook size={18} />
              </a>

              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
              >
                <SiInstagram size={18} />
              </a>

              {/* <a
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <SiLinkedin size={18} />
              </a> */}
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-column">
            <h4>Quick Links</h4>

            {quickLinks.map(([name, href]) => (
              <Link key={name} href={href}>
                {name}
                <ArrowUpRight size={13} />
              </Link>
            ))}
          </div>

          {/* Services */}
          <div className="footer-column">
            <h4>Services & Projects</h4>

            {services.map((service) => (
              <Link href="/#projects" key={service}>
                {service}
              </Link>
            ))}
          </div>

          {/* Contact Information */}
          <div className="footer-column footer-contact">
            <h4>Contact Information</h4>

            <p>
              <MapPin />
              Plot No. C-112, Near More Chowk,
              MIDC, Waluj, Aurangabad, Maharashtra
            </p>

            <a href="tel:02402991650">
              <Phone />
              0240-2991650
            </a>

            <a href="tel:+919922410372">
              <Phone />
              +91 9922410372
            </a>

            <a href="tel:+919595550570">
              <Phone />
              +91 9595555070
            </a>

            <a href="mailto:maharastrafire101@gmail.com">
              <Mail />
              Email Us
            </a>

            <small>
              Monday – Friday | 9:00 AM – 6:00 PM
            </small>
          </div>
        </div>

        {/* Copyright */}
        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} Maha Fire & Safety Solutions.
            All Rights Reserved.
          </p>

          <Link href="/privacy-policy">
            Privacy Policy
          </Link>

          <span>
            Designed with care by Itechguru
          </span>
        </div>
      </div>
    </footer>
  );
}
