"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import Container from "@/components/ui/Container";
import { SITE_CONFIG } from "@/constants/site";

const navLinks = [
  { title: "Services", href: "#services" },
  { title: "Technology", href: "#technology" },
  { title: "Doctors", href: "#doctors" },
  { title: "Blog", href: "/blog", showWhenHasPosts: true },
  { title: "Location", href: "#location" },
  { title: "Contact", href: "#contact" },
];

interface NavbarProps {
  showBlog?: boolean;
}

export default function Navbar({ showBlog = false }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const visibleNavLinks = navLinks.filter(
    (link) => !link.showWhenHasPosts || showBlog
  );

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      data-location="navbar"
      className={`fixed top-0 left-0 right-0 z-50 h-[72px] bg-surface-off-white/92 backdrop-blur-xl border-b border-outline-variant/25 transition-all duration-300 ${
        scrolled ? "shadow-md shadow-primary/15 bg-surface-off-white/96" : ""
      }`}
    >
      <nav>
        <Container className="flex items-center justify-between h-[72px]">
          <a href="/" className="flex items-center">
            <Image
              src="/images/logo/SuresmileLogo.png"
              alt="Sure Smile Dental Clinic & Orthodontic Centre logo"
              width={200}
              height={56}
              className="h-14 w-auto transition-transform hover:scale-105"
            />
          </a>

          <div className="hidden lg:flex items-center gap-8">
            {visibleNavLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-semibold text-on-surface-variant hover:text-primary transition-colors relative after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-[2px] after:bg-primary after:transition-all hover:after:w-full"
              >
                {item.title}
              </a>
            ))}
          </div>

          <a
            href={`https://wa.me/${SITE_CONFIG.whatsapp}?text=Hi%20Sure%20Smile!%20I%27d%20like%20to%20book%20an%20appointment.`}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden lg:inline-block bg-primary text-on-primary px-7 py-2.5 rounded-full text-sm font-semibold shadow-lg shadow-primary/30 hover:bg-primary-container hover:shadow-xl hover:shadow-primary/40 transition-all duration-300 hover:-translate-y-0.5"
          >
            Book Appointment
          </a>

          <button
            aria-label="Toggle menu"
            className="flex lg:hidden"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </Container>
      </nav>

      {isOpen && (
        <div className="lg:hidden bg-surface border-t border-outline-variant/25">
          <Container className="py-6 flex flex-col gap-4">
            {visibleNavLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="text-base font-medium text-on-surface-variant hover:text-primary transition-colors py-2"
              >
                {item.title}
              </a>
            ))}
            <a
              href={`https://wa.me/${SITE_CONFIG.whatsapp}`}
              className="bg-primary text-on-primary px-6 py-3 rounded-full text-sm font-medium text-center"
            >
              Book Appointment
            </a>
          </Container>
        </div>
      )}
    </header>
  );
}