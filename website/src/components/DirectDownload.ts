"use client";
import { REPO, type DownloadFile } from "@/lib/site";

let cachedAssets: { name: string; url: string }[] | null = null;

async function resolveAssetUrl(file: DownloadFile): Promise<{ url: string; actualName: string }> {
  try {
    if (!cachedAssets) {
      const controller = new AbortController();
      const t = setTimeout(() => controller.abort(), 2200);
      const res = await fetch(`https://api.github.com/repos/${REPO}/releases/latest`, {
        signal: controller.signal,
        headers: { Accept: "application/vnd.github+json" },
      });
      clearTimeout(t);
      if (res.ok) {
        const data = await res.json();
        cachedAssets = Array.isArray(data?.assets)
          ? data.assets.map((a: { name?: string; browser_download_url?: string }) => ({
              name: String(a.name || ""),
              url: String(a.browser_download_url || ""),
            }))
          : [];
      }
    }
    if (cachedAssets && cachedAssets.length > 0) {
      const exact = cachedAssets.find(a => a.name.toLowerCase() === file.fileName.toLowerCase());
      if (exact?.url) return { url: exact.url, actualName: exact.name };
      for (const fb of file.fallbackAssets) {
        const alt = cachedAssets.find(a => a.name.toLowerCase() === fb.toLowerCase());
        if (alt?.url) return { url: alt.url, actualName: alt.name };
      }
    }
  } catch {
    // Fall back silently to direct CDN asset URL
  }
  return { url: file.href, actualName: file.fileName };
}

export function triggerDirectDownload(
  file: DownloadFile,
  onStart?: (name: string) => void,
) {
  onStart?.(file.fileName);
  void resolveAssetUrl(file).then(({ url, actualName }) => {
    onStart?.(actualName);
    const a = document.createElement("a");
    a.href = url;
    a.setAttribute("download", actualName);
    a.rel = "noopener";
    a.style.display = "none";
    document.body.appendChild(a);
    a.click();
    a.remove();
  });
}
