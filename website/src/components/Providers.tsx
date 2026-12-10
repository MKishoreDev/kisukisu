"use client";
import { MotionConfig } from "framer-motion";
/** Every animation on the site respects the visitor's "reduce motion" setting. */
export const Providers = ({ children }: { children: React.ReactNode }) => (
  <MotionConfig reducedMotion="user">{children}</MotionConfig>
);
