"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { X, MapPin, Monitor, BookOpen, Home, Bus, Mic2 } from "lucide-react";
import { CAMPUS_GALLERY, INSTITUTE_INFO } from "@/data/bimitData";

interface CampusTourModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenEnquiry: (program?: string) => void;
}

const ICONS = {
  lab: Monitor,
  library: BookOpen,
  seminar: Mic2,
  hostel: Home,
  transport: Bus,
};

export default function CampusTourModal({
  isOpen,
  onClose,
  onOpenEnquiry,
}: CampusTourModalProps) {
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const current = CAMPUS_GALLERY[activeIdx];
  const Icon = ICONS[current.id as keyof typeof ICONS] ?? Monitor;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="campus-tour-title"
      data-lenis-prevent
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm animate-[modal-fade_0.25s_ease-out]"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-3xl max-h-[calc(100dvh-2rem)] overflow-y-auto overscroll-contain rounded-2xl bg-white shadow-2xl border border-slate-200"
      >
        <div className="bg-gradient-to-r from-[#1e3a8a] to-[#0284c7] px-6 py-4 text-white flex items-center justify-between">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-widest text-sky-200">
              Interactive Facility Explorer
            </p>
            <h3 id="campus-tour-title" className="text-lg font-extrabold">
              BIMIT Campus & Infrastructure — Bhubaneswar
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close campus tour"
            className="rounded-lg p-1.5 text-sky-100 hover:text-white hover:bg-white/10 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          <div className="flex flex-wrap gap-2">
            {CAMPUS_GALLERY.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`rounded-lg px-3.5 py-2 text-xs font-bold transition-colors cursor-pointer ${
                  idx === activeIdx
                    ? "bg-blue-700 text-white"
                    : "bg-slate-100 hover:bg-blue-50 text-slate-700"
                }`}
              >
                {item.title}
              </button>
            ))}
          </div>

          <div
            className={`rounded-2xl bg-gradient-to-br ${current.accent} text-white p-7 space-y-4`}
          >
            <div className="flex items-center justify-between">
              <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-bold text-white">
                {current.badge}
              </span>
              <Icon className="w-8 h-8 text-sky-100" />
            </div>
            <h4 className="text-2xl font-extrabold">{current.title}</h4>
            <p className="text-sm text-sky-50 leading-relaxed">
              {current.subtitle}
            </p>
            <div className="text-xs font-bold text-sky-200 pt-1">
              Highlight: {current.stats}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-xl bg-slate-50 border border-slate-200 p-4">
            <div className="flex items-start gap-2.5 text-xs text-slate-600">
              <MapPin className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
              <span>{INSTITUTE_INFO.address}</span>
            </div>
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenEnquiry("Campus Visit & MBA Enquiry");
              }}
              className="shrink-0 rounded-xl bg-blue-700 hover:bg-blue-800 text-white font-bold text-xs px-4 py-2.5 cursor-pointer"
            >
              Schedule Campus Visit
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
