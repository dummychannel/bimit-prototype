"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  Phone,
  Menu,
  X,
  Compass,
  ArrowUpRight,
} from "lucide-react";
import { motion } from "framer-motion";
import { INSTITUTE_INFO } from "@/data/bimitData";

interface NavbarProps {
  onOpenEnquiry: (preselectedProgram?: string) => void;
  onOpenTour: () => void;
}

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "MBA Tracks", href: "#programs" },
  { label: "Curriculum", href: "#curriculum" },
  { label: "Placements", href: "#placements" },
  { label: "Admissions", href: "#admissions" },
  { label: "Campus", href: "#campus" },
];

export default function Navbar({ onOpenEnquiry, onOpenTour }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHref, setActiveHref] = useState<string | null>(null);

  // Track which section sits in the middle band of the viewport
  useEffect(() => {
    const sections = NAV_LINKS.map((l) => document.querySelector<HTMLElement>(l.href)).filter(
      (el): el is HTMLElement => el !== null,
    );
    if (sections.length === 0) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveHref(`#${entry.target.id}`);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((el) => observer.observe(el));
    const hero = document.getElementById("hero");
    const heroObserver = hero
      ? new IntersectionObserver(([e]) => e.isIntersecting && setActiveHref(null), {
          rootMargin: "-45% 0px -50% 0px",
        })
      : null;
    if (hero) heroObserver?.observe(hero);
    return () => {
      observer.disconnect();
      heroObserver?.disconnect();
    };
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* Slim Royal Blue Top Strip (collapses smoothly on scroll) */}
      <div
        className={`bg-[#071229] text-slate-200 transition-all duration-300 overflow-hidden ${
          scrolled ? "max-h-0 opacity-0" : "max-h-12 opacity-100"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-1.5 flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-3 font-medium truncate">
            <span className="inline-flex items-center gap-1.5 text-white">
              <Phone className="w-3.5 h-3.5 text-sky-300 shrink-0" />
              <span>Helpline: {INSTITUTE_INFO.phone}</span>
            </span>
            <span className="hidden md:inline text-white/30">|</span>
            <span className="hidden md:inline text-sky-200">
              AICTE Approved · BPUT Affiliated · JEE Code: {INSTITUTE_INFO.jeeCode}
            </span>
          </div>

          <div className="hidden sm:flex items-center gap-4">
            <a href="#news" className="hover:text-white transition-colors">
              Latest Updates
            </a>
            <a href="#footer" className="hover:text-white transition-colors">
              Contact Campus
            </a>
            <button
              type="button"
              onClick={() => onOpenEnquiry("OJEE / MBA Counseling")}
              className="font-semibold text-white underline underline-offset-2 hover:text-sky-200 transition-colors cursor-pointer"
            >
              OJEE Counseling Desk
            </button>
          </div>
        </div>
      </div>

      {/* Main Single-Row Sticky Daylight Bar */}
      <div
        className={`border-b transition-all duration-300 ${
          scrolled
            ? "bg-white/95 backdrop-blur-lg border-slate-200 shadow-md"
            : "bg-white border-slate-200/80 shadow-xs"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[70px] flex items-center justify-between gap-4">
          {/* Clean Brand Lockup with Official BIMIT Crest */}
          <a
            href="#hero"
            className="flex items-center gap-2.5 sm:gap-3 shrink-0 group"
            aria-label="BIMIT Home"
          >
            <Image
              src="/bimit-logo.png"
              alt="BIMIT Official Emblem"
              width={139}
              height={100}
              priority
              className="h-10 sm:h-12 w-auto object-contain rounded-md"
            />
            <div>
              <div className="flex items-center gap-2">
                <span className="font-display font-extrabold text-lg sm:text-xl tracking-tight text-slate-900 group-hover:text-blue-700 transition-colors">
                  BIMIT
                </span>
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200">
                  Est. 1995
                </span>
              </div>
              <p className="text-[11px] font-medium text-slate-500 whitespace-nowrap">
                Bhubaneswar · Code: {INSTITUTE_INFO.jeeCode}
              </p>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Primary">
            {NAV_LINKS.map((item) => {
              const active = activeHref === item.href;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  aria-current={active ? "location" : undefined}
                  className={`relative px-3 py-2 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap ${
                    active ? "text-blue-700" : "text-slate-700 hover:text-blue-700 hover:bg-blue-50/70"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="navActivePill"
                      aria-hidden="true"
                      className="absolute inset-0 rounded-lg bg-blue-50 ring-1 ring-blue-200/80"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="relative">{item.label}</span>
                </a>
              );
            })}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden sm:flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onOpenTour}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 font-semibold text-xs px-3.5 py-2 transition-colors cursor-pointer"
            >
              <Compass className="w-3.5 h-3.5 text-blue-600" />
              <span>Campus Tour</span>
            </button>

            <button
              type="button"
              onClick={() => onOpenEnquiry("MBA 2026 Admissions")}
              className="inline-flex items-center gap-1.5 rounded-lg bg-blue-700 hover:bg-blue-800 text-white font-bold text-xs sm:text-sm px-4 py-2 shadow-sm transition-all cursor-pointer"
            >
              <span>Apply 2026</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-slate-200 bg-white text-slate-800 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Menu Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 shadow-xl">
          <div className="max-w-7xl mx-auto px-4 py-4 space-y-2">
            <div className="grid grid-cols-2 gap-2 pb-3 border-b border-slate-100">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="px-3 py-2.5 rounded-lg text-sm font-semibold text-slate-700 hover:bg-blue-50 hover:text-blue-700"
                >
                  {item.label}
                </a>
              ))}
            </div>
            <div className="flex flex-col sm:flex-row gap-2 pt-1">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenTour();
                }}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-slate-50 py-2.5 text-sm font-semibold text-slate-800 cursor-pointer"
              >
                <Compass className="w-4 h-4 text-blue-600" />
                Campus Tour
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenEnquiry("MBA 2026 Admissions");
                }}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg bg-blue-700 py-2.5 text-sm font-bold text-white cursor-pointer"
              >
                Apply 2026
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
