"use client";
import { useEffect, useState } from "react";
import type { OS } from "@/lib/site";
export function useOS() {
  const [os, setOs] = useState<OS | "mobile" | null>(null);
  useEffect(() => {
    const nav = navigator as Navigator & { userAgentData?: { platform?: string } };
    const s = (nav.userAgentData?.platform || navigator.platform || "") + " " + navigator.userAgent;
    setOs(/Android|iPhone|iPad|iPod/i.test(s) ? "mobile" : /Win/i.test(s) ? "windows" : /Mac/i.test(s) ? "mac" : /Linux|X11|CrOS/i.test(s) ? "linux" : null);
  }, []);
  return os;
}
