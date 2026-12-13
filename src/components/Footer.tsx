"use client";

import Image from "next/image";
import {
  MapPin,
  Phone,
  Mail,
  ChevronRight,
  ShieldCheck,
} from "lucide-react";
import { FOOTER_COLUMNS, INSTITUTE_INFO } from "@/data/bimitData";

interface FooterProps {
  onOpenEnquiry: (preselectedProgram?: string) => void;
  onOpenTour: () => void;
}

export default function Footer({ onOpenEnquiry, onOpenTour }: FooterProps) {
  return (
    <footer
      id="footer"
      className="bg-[#0f172a] text-slate-300 border-t border-slate-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 sm:gap-10">
          {/* Brand Summary */}
          <div className="sm:col-span-2 lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3.5">
              <div className="rounded-xl bg-white p-1.5 shadow-sm shrink-0">
                <Image
                  src="/bimit-logo.png"
                  alt="BIMIT Official Emblem"
                  width={139}
                  height={100}
                  className="h-11 w-auto object-contain"
                />
              </div>
              <div>
                <div className="font-display font-extrabold text-xl text-white">
                  {INSTITUTE_INFO.shortName}
                </div>
                <div className="text-xs text-sky-300 font-semibold">
                  Est. {INSTITUTE_INFO.established} · JEE Code: {INSTITUTE_INFO.jeeCode}
                </div>
              </div>
            </div>

            <p className="text-sm text-slate-400 leading-relaxed">
              {INSTITUTE_INFO.fullName}. {INSTITUTE_INFO.approval} &{" "}
              {INSTITUTE_INFO.affiliation}.
            </p>

            <div className="space-y-2.5 pt-2 text-xs sm:text-sm">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-sky-400 shrink-0 mt-1" />
                <span className="text-slate-300 leading-relaxed">
                  {INSTITUTE_INFO.address}
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-sky-400 shrink-0" />
                <a
                  href="tel:06742582001"
                  className="text-slate-200 hover:text-sky-300 font-semibold"
                >
                  {INSTITUTE_INFO.phone}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-sky-400 shrink-0" />
                <a
                  href={`mailto:${INSTITUTE_INFO.email}`}
                  className="text-slate-200 hover:text-sky-300"
                >
                  {INSTITUTE_INFO.email}
                </a>
              </div>
            </div>
          </div>

          {/* Link Columns */}
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.title} className="lg:col-span-2 space-y-3.5">
              <h3 className="text-sm font-extrabold uppercase tracking-wider text-white">
                {col.title}
              </h3>
              <ul className="space-y-2">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="group inline-flex items-center gap-1 text-xs sm:text-sm text-slate-400 hover:text-sky-300 transition-colors"
                    >
                      <ChevronRight className="w-3.5 h-3.5 text-sky-400/70 group-hover:translate-x-0.5 transition-transform" />
                      <span>{link.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Action Card */}
          <div className="sm:col-span-2 lg:col-span-2 space-y-4">
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-white">
              Quick Actions
            </h3>
            <div className="rounded-xl bg-slate-900 border border-slate-800 p-4 space-y-3">
              <div className="flex items-center gap-2 text-xs font-semibold text-amber-300">
                <ShieldCheck className="w-4 h-4 shrink-0" />
                <span>OJEE Admissions Open</span>
              </div>
              <button
                type="button"
                onClick={() => onOpenEnquiry("MBA 2026 Admissions")}
                className="w-full rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs py-2.5 px-3 transition-colors cursor-pointer"
              >
                Enquire Now
              </button>
              <button
                type="button"
                onClick={onOpenTour}
                className="w-full rounded-lg bg-slate-800 hover:bg-slate-700 text-white font-semibold text-xs py-2.5 px-3 transition-colors cursor-pointer"
              >
                Explore Campus Facilities
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-slate-800/80 bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-20 sm:py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <p>
            © {new Date().getFullYear()} {INSTITUTE_INFO.fullName} ({INSTITUTE_INFO.shortName}).
            All Rights Reserved.
          </p>
          <p className="text-slate-500">
            Approved by AICTE · Affiliated to BPUT, Odisha · JEE Code: {INSTITUTE_INFO.jeeCode}
          </p>
        </div>
      </div>
    </footer>
  );
}
