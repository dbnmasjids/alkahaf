import type { Article, Publication } from "./siteContent";

export type ContentCategory = Article["category"] | Publication["category"];

const categoryBadgeClasses: Record<ContentCategory, string> = {
  Spirituality: "bg-indigo-600 text-white",
  Finance: "bg-emerald-600 text-white",
  Ramadan: "bg-purple-600 text-white",
  Dhikr: "bg-blue-600 text-white",
  "Islamic Ethics": "bg-orange-600 text-white",
  "Quran Studies": "bg-green-600 text-white",
  Fiqh: "bg-rose-600 text-white",
  Biography: "bg-teal-600 text-white",
  History: "bg-amber-600 text-white",
  Gratitude: "bg-lime-600 text-white",
  "Character Building": "bg-cyan-600 text-white",
};

export const getCategoryBadgeClass = (category: ContentCategory) =>
  categoryBadgeClasses[category] ?? "bg-gray-600 text-white";

export const getFileNameFromPath = (path: string) => path.split("/").pop() || "document";

export const toEncodedAssetUrl = (path: string) => encodeURI(path);

export const openFileInNewTab = (path: string) => {
  window.open(toEncodedAssetUrl(path), "_blank", "noopener,noreferrer");
};

export const downloadFile = (path: string) => {
  const link = document.createElement("a");
  link.href = toEncodedAssetUrl(path);
  link.download = getFileNameFromPath(path);
  link.target = "_blank";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};
