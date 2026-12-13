"use client";

import { useEffect, useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { X, CheckCircle2, GraduationCap, PhoneCall } from "lucide-react";
import { INSTITUTE_INFO, PROGRAM_TRACKS } from "@/data/bimitData";

interface EnquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialProgram?: string;
}

export default function EnquiryModal({
  isOpen,
  onClose,
  initialProgram,
}: EnquiryModalProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [exam, setExam] = useState("OJEE (Code: BIM)");
  const [program, setProgram] = useState(initialProgram || "MBA Full-Time (2 Years)");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (initialProgram) {
      setProgram(initialProgram);
    }
  }, [initialProgram]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setName("");
    setEmail("");
    setPhone("");
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="enquiry-modal-title"
      data-lenis-prevent
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm animate-[modal-fade_0.25s_ease-out]"
      onClick={resetAndClose}
    >
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg max-h-[calc(100dvh-2rem)] overflow-y-auto overscroll-contain rounded-2xl bg-white shadow-2xl border border-slate-200"
      >
        <div className="bg-gradient-to-r from-[#1e3a8a] to-[#0284c7] px-6 py-5 text-white flex items-start justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-200 uppercase tracking-wider">
              <GraduationCap className="w-4 h-4" />
              BIMIT Admissions Desk
            </div>
            <h3 id="enquiry-modal-title" className="text-xl font-extrabold mt-1">
              Admission & OJEE Counseling Enquiry
            </h3>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            aria-label="Close modal"
            className="rounded-lg p-1.5 text-sky-100 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6">
          {submitted ? (
            <div className="text-center py-6 space-y-4">
              <div className="w-14 h-14 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h4 className="text-xl font-extrabold text-slate-900">
                Enquiry Recorded (Prototype Demo)
              </h4>
              <p className="text-sm text-slate-600 leading-relaxed">
                Thank you, <strong>{name || "Applicant"}</strong>. Your interest in{" "}
                <strong>{program}</strong> ({exam}) has been captured in this prototype. For
                direct campus counseling, call{" "}
                <strong className="text-blue-700">{INSTITUTE_INFO.phone}</strong>.
              </p>
              <button
                type="button"
                onClick={resetAndClose}
                className="rounded-xl bg-blue-700 hover:bg-blue-800 text-white font-bold text-sm px-6 py-3 cursor-pointer"
              >
                Done
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">
                  Full Name *
                </label>
                <input
                  required
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your full name"
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">
                    Phone Number *
                  </label>
                  <input
                    required
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98XXX XXXXX"
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">
                    Email Address *
                  </label>
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">
                    Program / Track
                  </label>
                  <select
                    value={program}
                    onChange={(e) => setProgram(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="MBA Full-Time (2 Years)">MBA Full-Time (2 Years)</option>
                    {PROGRAM_TRACKS.map((t) => (
                      <option key={t.id} value={t.title}>
                        {t.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">
                    Entrance Exam
                  </label>
                  <select
                    value={exam}
                    onChange={(e) => setExam(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="OJEE (Code: BIM)">OJEE (Code: BIM)</option>
                    <option value="MAT / CAT / XAT">MAT / CAT / XAT</option>
                    <option value="Appearing / Counseling">Appearing / Counseling</option>
                  </select>
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 pt-2 border-t border-slate-100">
                <div className="flex items-center gap-1.5 text-xs text-slate-500">
                  <PhoneCall className="w-3.5 h-3.5 text-blue-600" />
                  <span>Helpline: {INSTITUTE_INFO.phone}</span>
                </div>
                <button
                  type="submit"
                  className="rounded-xl bg-blue-700 hover:bg-blue-800 text-white font-bold text-sm px-6 py-3 shadow-sm transition-colors cursor-pointer"
                >
                  Submit Enquiry
                </button>
              </div>
            </form>
          )}
        </div>
      </motion.div>
    </div>
  );
}
