/** Opening and downloading the PDFs, audio and posters linked from `src/content/`. */
import type { SyntheticEvent } from "react";

/**
 * Props for `<img>` tags showing B2 posters. B2 sends no `Vary: Origin` on plain requests, so a
 * poster the site cached without CORS breaks the admin page's thumbnails, which load with CORS.
 * A copy already cached the plain way fails the CORS check, so the image then retries without it.
 */
export const posterImageProps = {
  crossOrigin: "anonymous",
  onError: (event: SyntheticEvent<HTMLImageElement>) => event.currentTarget.removeAttribute("crossorigin"),
} as const;

const getFileNameFromPath = (path: string) => path.split("/").pop() || "document";

const toEncodedAssetUrl = (path: string) => encodeURI(path);

export const openFileInNewTab = (path: string) => {
  window.open(toEncodedAssetUrl(path), "_blank", "noopener,noreferrer");
};

/**
 * Browsers ignore `download` on links to another origin, so files on Backblaze B2 are fetched first
 * (allowed by the bucket's CORS rule). If that fails, the file opens in a new tab instead.
 */
const toDownloadHref = async (url: URL) => {
  if (url.origin === window.location.origin) return { href: url.href, isBlob: false };
  try {
    /** B2 sends no `Vary: Origin` on plain requests, so a copy cached by a viewed PDF or the audio player would fail CORS. */
    const response = await fetch(url, { cache: "no-store" });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return { href: URL.createObjectURL(await response.blob()), isBlob: true };
  } catch {
    return { href: url.href, isBlob: false };
  }
};

export const downloadFile = async (path: string) => {
  const { href, isBlob } = await toDownloadHref(new URL(toEncodedAssetUrl(path), window.location.href));
  const link = document.createElement("a");
  link.href = href;
  link.download = getFileNameFromPath(path);
  link.target = "_blank";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  if (isBlob) setTimeout(() => URL.revokeObjectURL(href), 60_000);
};
