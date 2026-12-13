"use client";

import type { ReactNode } from "react";
import { ReactLenis } from "lenis/react";
import "lenis/dist/lenis.css";

/** Height of the sticky navbar, used so anchor jumps don't land under it. */
export const NAV_OFFSET = -76;

/** Long, soft ease-out used by Lenis for programmatic and anchor scrolls. */
export const smoothEase = (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t));

export default function SmoothScroll({ children }: { children: ReactNode }) {
  return (
    <ReactLenis
      root
      options={{
        autoRaf: true,
        lerp: 0.085,
        wheelMultiplier: 0.95,
        smoothWheel: true,
        // Touch devices keep their native momentum scrolling
        syncTouch: false,
        anchors: { offset: NAV_OFFSET, duration: 1.4, easing: smoothEase },
        stopInertiaOnNavigate: true,
        allowNestedScroll: true,
      }}
    >
      {children}
    </ReactLenis>
  );
}
