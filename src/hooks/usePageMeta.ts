import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { HOME_DESCRIPTION, HOME_TITLE, SITE_IMAGE, SITE_IMAGE_ALT, SITE_NAME, SITE_URL, setPageJsonLd } from "@/lib/seo";

interface PageMeta {
  title?: string;
  description?: string;
}

const setMeta = (attribute: "name" | "property", key: string, content: string) => {
  let tag = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute(attribute, key);
    document.head.appendChild(tag);
  }
  tag.content = content;
};

/**
 * Title, description, canonical URL and page JSON-LD for search results and link previews.
 * The homepage passes nothing. index.html has a homepage canonical as the first-paint default;
 * this hook replaces it after each route change.
 */
export const usePageMeta = ({ title, description }: PageMeta = {}) => {
  const { pathname } = useLocation();

  useEffect(() => {
    const fullTitle = title ? `${title} – ${SITE_NAME}` : HOME_TITLE;
    const summary = description ?? HOME_DESCRIPTION;
    const url = `${SITE_URL}${pathname === "/" ? "/" : pathname.replace(/\/+$/, "")}`;

    document.title = fullTitle;
    setMeta("name", "title", fullTitle);
    setMeta("name", "description", summary);
    setMeta("property", "og:title", fullTitle);
    setMeta("property", "og:description", summary);
    setMeta("property", "og:url", url);
    setMeta("property", "og:image", SITE_IMAGE);
    setMeta("property", "og:image:alt", SITE_IMAGE_ALT);
    setMeta("name", "twitter:title", fullTitle);
    setMeta("name", "twitter:description", summary);
    setMeta("name", "twitter:image", SITE_IMAGE);
    setMeta("name", "twitter:image:alt", SITE_IMAGE_ALT);
    setMeta("name", "twitter:url", url);

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = url;
    setPageJsonLd(pathname, fullTitle, summary);
  }, [title, description, pathname]);
};
