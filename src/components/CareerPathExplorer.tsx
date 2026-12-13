"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Briefcase,
  TrendingUp,
  Users,
  Cpu,
  ShieldCheck,
  BarChart3,
  Globe,
  Award,
  Layers,
  Sparkles,
  ArrowRight,
  RotateCcw,
} from "lucide-react";
import { PROGRAM_TRACKS, type ProgramTrack } from "@/data/bimitData";
import { ScrollReveal } from "./ScrollReveal";

interface CareerPathExplorerProps {
  onOpenEnquiry: (preselectedProgram?: string) => void;
}

const ICON_MAP = {
  Briefcase,
  TrendingUp,
  Users,
  Cpu,
  ShieldCheck,
  BarChart3,
  Globe,
  Award,
  Layers,
};

const LEVELS = ["All", "Postgraduate", "Skill Certification", "Executive"] as const;

export default function CareerPathExplorer({
  onOpenEnquiry,
}: CareerPathExplorerProps) {
  const [level, setLevel] = useState<string>("All");
  const [mode, setMode] = useState<string>("All");
  const [selectedTrack, setSelectedTrack] = useState<ProgramTrack>(PROGRAM_TRACKS[0]);

  const filteredTracks = useMemo(() => {
    return PROGRAM_TRACKS.filter((track) => {
      if (level !== "All" && track.level !== level) return false;
      if (mode !== "All" && track.mode !== mode) return false;
      return true;
    });
  }, [level, mode]);

  const handleReset = () => {
    setLevel("All");
    setMode("All");
  };

  return (
    <section id="programs" className="py-16 sm:py-20 bg-[#edf2fa] border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-blue-700 bg-blue-50 border border-blue-200 px-3 py-1 rounded-full mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              Academics & MBA Specializations
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Explore BIMIT Programs & Career Tracks
            </h2>
            <p className="text-slate-600 mt-2.5 text-sm sm:text-base">
              AICTE Approved & BPUT Affiliated specializations tailored for modern management,
              financial leadership, and enterprise IT careers.
            </p>
          </div>

          {/* Original Horizontal Filter Toolbar (No copied CUTM sidebar box) */}
          <div className="w-full lg:w-auto flex flex-wrap items-center gap-2 bg-white p-2 rounded-2xl border border-slate-200 shadow-xs">
            {LEVELS.map((lvl) => (
              <button
                key={lvl}
                type="button"
                onClick={() => setLevel(lvl)}
                className={`rounded-xl px-3.5 py-2 text-xs font-bold transition-colors cursor-pointer ${
                  level === lvl
                    ? "bg-blue-700 text-white shadow-xs"
                    : "text-slate-600 hover:bg-slate-100"
                }`}
              >
                {lvl === "All" ? "All Tracks" : lvl}
              </button>
            ))}

            <select
              aria-label="Filter by delivery mode"
              value={mode}
              onChange={(e) => setMode(e.target.value)}
              className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="All">All Modes</option>
              <option value="Full-Time Campus">Full-Time Campus</option>
              <option value="Industry Blended">Industry Blended</option>
            </select>

            {(level !== "All" || mode !== "All") && (
              <button
                type="button"
                onClick={handleReset}
                title="Reset Filters"
                className="rounded-xl border border-slate-200 bg-slate-100 hover:bg-slate-200 text-slate-700 p-2 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
        </ScrollReveal>

        {/* Selected Track Spotlight Banner (Rich Deep Navy Contrast) */}
        <ScrollReveal delay={0.08}>
        <div className="mb-8 rounded-2xl bg-gradient-to-r from-[#0b1f47] via-[#132e66] to-[#1b3e82] text-white border border-blue-800/60 p-5 sm:p-7 flex flex-col md:flex-row md:items-center justify-between gap-5 shadow-lg">
          <div className="space-y-2 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-amber-400 text-slate-950">
                Selected Track
              </span>
              <span className="text-xs font-semibold text-sky-200">
                {selectedTrack.affiliation} · {selectedTrack.duration}
              </span>
            </div>
            <h3 className="text-lg sm:text-xl font-extrabold text-white">
              {selectedTrack.title}
            </h3>
            <p className="text-sm text-sky-100/90">{selectedTrack.description}</p>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {selectedTrack.careers.map((career) => (
                <span
                  key={career}
                  className="text-[11px] font-semibold bg-white/12 border border-white/20 text-sky-100 px-2.5 py-0.5 rounded-full"
                >
                  {career}
                </span>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() => onOpenEnquiry(selectedTrack.title)}
            className="shrink-0 inline-flex items-center justify-center gap-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-sm px-5 py-3 shadow-md transition-colors cursor-pointer"
          >
            Enquire for This Track
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
        </ScrollReveal>

        {/* 3-Column Bento Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredTracks.map((track, idx) => {
            const IconComponent = ICON_MAP[track.iconName];
            const isSelected = selectedTrack.id === track.id;
            return (
              <ScrollReveal key={track.id} delay={(idx % 3) * 0.06}>
              <motion.div
                layout
                whileHover={{ y: -3 }}
                onClick={() => setSelectedTrack(track)}
                className={`h-full group cursor-pointer rounded-2xl bg-white p-5 sm:p-6 border transition-all flex flex-col justify-between ${
                  isSelected
                    ? "border-blue-600 ring-2 ring-blue-600/15 shadow-md"
                    : "border-slate-200 hover:border-blue-300 shadow-xs hover:shadow-md"
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div
                      className={`w-11 h-11 rounded-xl bg-gradient-to-br ${track.accentColor} flex items-center justify-center text-white shadow-sm`}
                    >
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-slate-100 text-slate-700">
                      {track.duration}
                    </span>
                  </div>

                  <div className="text-[11px] font-bold uppercase tracking-wider text-blue-700">
                    {track.level}
                  </div>
                  <h4 className="text-base font-extrabold text-slate-900 mt-1 group-hover:text-blue-700 transition-colors">
                    {track.title}
                  </h4>
                  <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                    {track.description}
                  </p>

                  <ul className="mt-4 space-y-1.5 border-t border-slate-100 pt-3">
                    {track.highlights.map((h) => (
                      <li
                        key={h}
                        className="text-xs text-slate-700 flex items-start gap-2"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-1.5 shrink-0" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-[11px] font-semibold text-slate-500">
                    {track.mode}
                  </span>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedTrack(track);
                      onOpenEnquiry(track.title);
                    }}
                    className="inline-flex items-center gap-1 text-xs font-bold text-blue-700 hover:text-amber-600 transition-colors cursor-pointer"
                  >
                    Apply Now
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </motion.div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
