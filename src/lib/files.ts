/** Opening and downloading the PDFs, audio and posters linked from `src/content/`. */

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
