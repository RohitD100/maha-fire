"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X, ArrowUpRight } from "lucide-react";

const links = [
  { name: "Home", href: "/" },
  { name: "Projects", href: "/projects" },
  { name: "Services", href: "/services" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
  { name: "Careers", href: "/careers" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="nav-inner">
        <Link href="/" className="logo">
          <Image
            src="/images/logo.png"
            alt="Maha Fire & Safety Solutions Logo"
            width={65}
            height={60}
            priority
            className="logo-image"
          />

          <span className="logo-text">
            Maha Fire <span>& Safety</span>
            <small>SOLUTIONS</small>
          </span>
        </Link>

        <nav className="desktop-nav">
          {links.map((link) => (
            <Link key={link.name} href={link.href}>
              {link.name}
            </Link>
          ))}
        </nav>

        <Link href="/contact" className="nav-cta">
          Get Started <ArrowUpRight size={17} />
        </Link>

        <button
          className="menu-toggle"
          onClick={() => setOpen(!open)}
          aria-label="Toggle navigation"
          aria-expanded={open}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <nav className="mobile-nav">
          {links.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setOpen(false)}
            >
              {link.name}
            </Link>
          ))}
          <Link href="/contact" onClick={() => setOpen(false)}>
            Get Started →
          </Link>
        </nav>
      )}
    </header>
  );
}
