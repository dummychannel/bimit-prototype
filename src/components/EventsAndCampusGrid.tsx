"use client";

import { useState } from "react";
import {
  Calendar,
  ArrowUpRight,
  Monitor,
  BookOpen,
  Mic2,
  Home,
  Bus,
  Compass,
} from "lucide-react";
import { CAMPUS_GALLERY, NEWS_EVENTS } from "@/data/bimitData";
import { ScrollReveal } from "./ScrollReveal";

interface EventsAndCampusGridProps {
  onOpenTour: () => void;
  onOpenEnquiry: (preselectedProgram?: string) => void;
}

const FACILITY_ICONS = {
  lab: Monitor,
  library: BookOpen,
  seminar: Mic2,
  hostel: Home,
  transport: Bus,
};

export default function EventsAndCampusGrid({
  onOpenTour,
  onOpenEnquiry,
}: EventsAndCampusGridProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const categories = ["All", "Placement", "Academics", "Workshop", "Campus"];

  const visibleEvents =
    selectedCategory === "All"
      ? NEWS_EVENTS
      : NEWS_EVENTS.filter((e) => e.category === selectedCategory);

  return (
    <>
      {/* Events & Announcements */}
      <section id="news" className="py-16 sm:py-20 bg-[#eaf1ff] border-b border-blue-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-blue-700">
                Campus Happenings
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mt-1">
                Latest News, Workshops & Notices
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`rounded-lg px-3.5 py-2 text-xs font-bold transition-colors cursor-pointer ${
                    selectedCategory === cat
                      ? "bg-blue-700 text-white shadow-xs"
                      : "bg-white border border-slate-200 text-slate-700 hover:bg-blue-50"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </ScrollReveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {visibleEvents.map((evt, idx) => (
              <ScrollReveal key={evt.id} delay={idx * 0.06}>
              <article
                className="h-full group rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="h-1.5 bg-gradient-to-r from-blue-600 via-sky-500 to-amber-500" />
                  <div className="p-5 space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-block rounded-md bg-blue-50 border border-blue-200 text-blue-700 text-[11px] font-bold px-2.5 py-1">
                        {evt.tag}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-500">
                        <Calendar className="w-3 h-3" />
                        {evt.date}
                      </span>
                    </div>

                    <h3 className="text-base font-extrabold text-slate-900 group-hover:text-blue-700 transition-colors leading-snug">
                      {evt.title}
                    </h3>

                    <p className="text-xs text-slate-600 leading-relaxed">
                      {evt.summary}
                    </p>
                  </div>
                </div>

                <div className="px-5 py-3.5 bg-[#0f295c] group-hover:bg-blue-900 transition-colors flex items-center justify-between">
                  <span className="text-xs font-bold text-sky-200">
                    BIMIT Bulletin
                  </span>
                  <button
                    type="button"
                    onClick={() => onOpenEnquiry(evt.title)}
                    className="inline-flex items-center gap-1 text-xs font-extrabold text-amber-300 cursor-pointer"
                  >
                    Request Details
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Life & Learning @ BIMIT Bento Grid */}
      <section id="campus" className="py-16 sm:py-20 bg-gradient-to-b from-[#f4f6fb] to-[#e9eff8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-amber-700">
                Mancheswar Campus Infrastructure
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mt-1">
                How You Learn @ BIMIT
              </h2>
              <p className="text-sm sm:text-base text-slate-600 mt-2 max-w-2xl">
                Designed for focused study, hands-on IT mastery, and residential comfort in
                Bhubaneswar.
              </p>
            </div>

            <button
              type="button"
              onClick={onOpenTour}
              className="inline-flex items-center gap-2 rounded-xl bg-blue-700 hover:bg-blue-800 text-white font-bold text-sm px-5 py-3 shadow-sm transition-colors self-start cursor-pointer"
            >
              <Compass className="w-4 h-4 text-sky-200" />
              Open Interactive Campus Tour
            </button>
          </div>
        </ScrollReveal>

          <ScrollReveal delay={0.08}>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[minmax(190px,auto)] md:auto-rows-[210px]">
            {CAMPUS_GALLERY.map((item) => {
              const Icon =
                FACILITY_ICONS[item.id as keyof typeof FACILITY_ICONS] ?? Monitor;
              return (
                <div
                  key={item.id}
                  onClick={onOpenTour}
                  className={`group relative overflow-hidden rounded-2xl bg-[#0f295c] bg-gradient-to-br ${item.accent} text-white p-5 sm:p-6 flex flex-col justify-between cursor-pointer shadow-sm hover:shadow-xl transition-all ${item.span}`}
                >
                  <div
                    aria-hidden="true"
                    className="absolute -right-8 -bottom-8 w-36 h-36 rounded-full bg-white/10 blur-xl group-hover:scale-125 transition-transform duration-500"
                  />

                  <div className="relative z-10 flex items-center justify-between gap-2">
                    <span className="inline-block rounded-full bg-white/20 border border-white/25 px-3 py-1 text-[11px] font-bold text-white">
                      {item.badge}
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center">
                      <Icon className="w-5 h-5 text-sky-100" />
                    </div>
                  </div>

                  <div className="relative z-10 space-y-1.5">
                    <h3 className="text-lg sm:text-xl font-extrabold leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-xs text-sky-100/90 leading-relaxed line-clamp-2">
                      {item.subtitle}
                    </p>
                    <div className="pt-1 text-[11px] font-bold text-sky-200">
                      {item.stats} · View Facility →
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
