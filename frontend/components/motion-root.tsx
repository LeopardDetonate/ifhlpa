// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
"use client";

import { MotionConfig } from "motion/react";
import { motionTransition } from "@/lib/motion";

export function MotionRoot({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user" transition={motionTransition}>
      {children}
    </MotionConfig>
  );
}
