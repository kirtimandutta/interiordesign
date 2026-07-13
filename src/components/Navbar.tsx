"use client";

import { useEffect, useState } from "react";

interface NavbarProps {
  sequenceComplete?: boolean;
}

export default function Navbar({ sequenceComplete = false }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const goStudio = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!sequenceComplete) {
      e.preventDefault();
      return;
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 z-50 flex w-full items-center justify-between px-6 py-6 transition-all duration-500 md:px-12 ${
        scrolled
          ? "border-b border-white/[0.04] bg-[#050608]/75 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <a
        href="#portfolio"
        className="relative z-10 shrink-0 font-body text-sm font-medium uppercase tracking-[0.4em] text-[#EAEAEA]"
      >
        SPACEFY INTERIOR
      </a>

      <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-10 md:flex">
        <a
          href="#portfolio"
          className="font-body text-xs uppercase tracking-[0.2em] text-[#7A828A] transition-colors duration-300 hover:text-[#F4E3B1]"
        >
          Portfolio
        </a>
        <a
          href="#the-studio"
          onClick={goStudio}
          className="font-body text-xs uppercase tracking-[0.2em] text-[#7A828A] transition-colors duration-300 hover:text-[#F4E3B1]"
        >
          The Studio
        </a>
        <a
          href="#journal"
          className="font-body text-xs uppercase tracking-[0.2em] text-[#7A828A] transition-colors duration-300 hover:text-[#F4E3B1]"
        >
          Journal
        </a>
      </nav>

      <a
        href="#consultation"
        className="relative z-10 shrink-0 border border-[#A8763E] px-6 py-2.5 font-body text-xs font-medium uppercase tracking-[0.15em] text-[#EAEAEA] transition-all duration-300 hover:bg-[#A8763E] hover:text-[#050608]"
      >
        CONSULTATION
      </a>
    </header>
  );
}
