"use client";
import { useEffect, useState } from "react";
import { REPO } from "@/lib/site";
/** Live GitHub star count: one public API call, cached in the browser for a day. No tracking. */
export function useStars() {
  const [n, setN] = useState<number | null>(null);
  useEffect(() => {
    try {
      const c = JSON.parse(localStorage.getItem("kisu-stars") || "null");
      if (c && Date.now() - c.t < 864e5) { setN(c.n); return; }
    } catch {}
    fetch(`https://api.github.com/repos/${REPO}`).then(r => (r.ok ? r.json() : null)).then(j => {
      if (j && typeof j.stargazers_count === "number") {
        setN(j.stargazers_count);
        try { localStorage.setItem("kisu-stars", JSON.stringify({ n: j.stargazers_count, t: Date.now() })); } catch {}
      }
    }).catch(() => {});
  }, []);
  return n && n > 0 ? (n >= 1000 ? `${(n / 1000).toFixed(1)}k` : String(n)) : null;
}
