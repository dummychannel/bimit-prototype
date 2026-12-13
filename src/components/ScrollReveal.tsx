"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  wrap,
} from "framer-motion";

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[3px] origin-left z-50 bg-gradient-to-r from-sky-400 via-blue-500 to-amber-400 pointer-events-none"
    />
  );
}

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  yOffset?: number;
}

/** Fades, lifts and un-blurs its content the first time it enters the viewport. */
export function ScrollReveal({
  children,
  className = "",
  delay = 0,
  yOffset = 36,
}: ScrollRevealProps) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      initial={
        reduce
          ? { opacity: 0 }
          : { opacity: 0, y: yOffset, scale: 0.985, filter: "blur(6px)" }
      }
      whileInView={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.12, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.9, ease: EASE_OUT_EXPO, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface RevealTextProps {
  text: string;
  className?: string;
  as?: "h1" | "h2" | "h3";
  delay?: number;
}

/** Heading whose words slide up from behind a mask, one after another. */
export function RevealText({ text, className = "", as = "h2", delay = 0 }: RevealTextProps) {
  const reduce = useReducedMotion();
  const Tag = motion[as];
  const words = text.split(" ");

  return (
    <Tag
      aria-label={text}
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.5 }}
      transition={{ staggerChildren: 0.055, delayChildren: delay }}
    >
      {words.map((word, i) => (
        <span
          key={`${word}-${i}`}
          aria-hidden="true"
          className={`inline-block overflow-hidden align-bottom pb-[0.12em] -mb-[0.12em] ${
            i < words.length - 1 ? "mr-[0.26em]" : ""
          }`}
        >
          <motion.span
            className="inline-block will-change-transform"
            variants={{
              hidden: reduce ? { opacity: 0 } : { y: "110%", rotate: 4 },
              visible: { y: "0%", rotate: 0, opacity: 1 },
            }}
            transition={{ duration: 0.85, ease: EASE_OUT_EXPO }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

interface ParallaxProps {
  children: ReactNode;
  className?: string;
  /** Pixels travelled across the element's pass through the viewport. Negative moves against scroll. */
  distance?: number;
  /** Only apply the effect at or above this viewport width (px). */
  minWidth?: number;
}

function useMinWidth(minWidth: number) {
  const [matches, setMatches] = useState(minWidth === 0);
  useEffect(() => {
    if (minWidth === 0) return;
    const mq = window.matchMedia(`(min-width: ${minWidth}px)`);
    const update = () => setMatches(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, [minWidth]);
  return matches;
}

/** Shifts its content vertically at a different speed from the page scroll. */
export function Parallax({
  children,
  className = "",
  distance = 60,
  minWidth = 0,
}: ParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const enabled = useMinWidth(minWidth) && !reduce;
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [distance / 2, -distance / 2]);

  return (
    <motion.div ref={ref} style={enabled ? { y } : undefined} className={className}>
      {children}
    </motion.div>
  );
}

interface VelocityMarqueeProps {
  items: string[];
  baseVelocity?: number;
  className?: string;
}

/**
 * Infinite marquee that drifts on its own and speeds up / reverses with
 * the scroll velocity, so it feels physically tied to the smooth scroll.
 */
export function VelocityMarquee({
  items,
  baseVelocity = -2.4,
  className = "",
}: VelocityMarqueeProps) {
  const reduce = useReducedMotion();
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, { damping: 50, stiffness: 400 });
  const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 4], { clamp: false });
  const skewX = useTransform(smoothVelocity, [-2500, 0, 2500], [8, 0, -8]);
  const x = useTransform(baseX, (v) => `${wrap(-25, -50, v)}%`);
  const direction = useRef(1);

  useAnimationFrame((_, delta) => {
    if (reduce) return;
    let moveBy = direction.current * baseVelocity * (delta / 1000);
    const vf = velocityFactor.get();
    if (vf < 0) direction.current = -1;
    else if (vf > 0) direction.current = 1;
    moveBy += direction.current * moveBy * vf;
    baseX.set(baseX.get() + moveBy);
  });

  const row = (
    <>
      {items.map((item, i) => (
        <span key={i} className="inline-flex items-center gap-5 sm:gap-8 pr-5 sm:pr-8">
          <span>{item}</span>
          <span aria-hidden="true" className="w-1.5 h-1.5 sm:w-2 sm:h-2 rotate-45 bg-amber-400 shrink-0" />
        </span>
      ))}
    </>
  );

  return (
    <div className={`overflow-hidden whitespace-nowrap ${className}`}>
      <motion.div
        aria-hidden="true"
        className="flex w-max will-change-transform"
        style={reduce ? undefined : { x, skewX }}
      >
        {row}
        {row}
        {row}
        {row}
      </motion.div>
      <span className="sr-only">{items.join(", ")}</span>
    </div>
  );
}
