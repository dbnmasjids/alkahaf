export const categoryBadgeClass = "bg-gold/10 text-gold-deep ring-1 ring-inset ring-gold/30";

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
