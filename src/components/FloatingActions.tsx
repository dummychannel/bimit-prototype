"use client";

import { useEffect, useState } from "react";
import { ArrowUp, MessageSquareText } from "lucide-react";
import { useLenis } from "lenis/react";
import { AnimatePresence, motion } from "framer-motion";
import { smoothEase } from "./SmoothScroll";

interface FloatingActionsProps {
  onOpenEnquiry: (preselectedProgram?: string) => void;
}

export default function FloatingActions({ onOpenEnquiry }: FloatingActionsProps) {
  const [showTop, setShowTop] = useState(false);
  const lenis = useLenis();

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 420);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="fixed bottom-4 right-4 z-40 flex items-center gap-2">
      <AnimatePresence>
        {showTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.6, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.6, y: 10 }}
            transition={{ type: "spring", stiffness: 420, damping: 26 }}
            type="button"
            onClick={() =>
              lenis
                ? lenis.scrollTo(0, { duration: 1.6, easing: smoothEase })
                : window.scrollTo({ top: 0, behavior: "smooth" })
            }
            aria-label="Scroll to top"
            className="w-10 h-10 rounded-full bg-white border border-slate-200 text-slate-700 hover:bg-slate-100 shadow-md flex items-center justify-center transition-colors cursor-pointer"
          >
            <ArrowUp className="w-4 h-4" />
          </motion.button>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => onOpenEnquiry("Admissions Guidance")}
        className="inline-flex items-center gap-2 rounded-full bg-blue-700 hover:bg-blue-800 text-white font-bold text-xs px-4 py-2.5 shadow-lg shadow-blue-900/20 transition-transform hover:scale-105 cursor-pointer"
      >
        <MessageSquareText className="w-3.5 h-3.5" />
        <span>Admissions Help</span>
      </button>
    </div>
  );
}
