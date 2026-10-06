import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const SITE_URL = "https://alkahafpublications.org";
const SITE_NAME = "Al Kaḥaf Publications";
/** Same as the <title> and description in index.html. */
const HOME_TITLE = `${SITE_NAME} - Wisdom for the Mind, Light for the Soul`;
const HOME_DESCRIPTION =
  "Wisdom for the Mind, Light for the Soul. Providing authentic Islamic knowledge and fostering community growth in Zambia and beyond. Access Islamic articles, ebooks, audio lectures, and support welfare projects.";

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
 * Title, description and canonical URL for search results and link previews; the homepage passes nothing.
 * index.html carries no canonical link: every route serves that same file, so a fixed one would point
 * all pages at the homepage. Google reads the one added here after rendering.
 */
export const usePageMeta = ({ title, description }: PageMeta = {}) => {
  const { pathname } = useLocation();

  useEffect(() => {
    const fullTitle = title ? `${title} – ${SITE_NAME}` : HOME_TITLE;
    const summary = description ?? HOME_DESCRIPTION;
    const url = `${SITE_URL}${pathname === "/" ? "/" : pathname.replace(/\/+$/, "")}`;

    document.title = fullTitle;
    setMeta("name", "description", summary);
    setMeta("property", "og:title", fullTitle);
    setMeta("property", "og:description", summary);
    setMeta("property", "og:url", url);
    setMeta("name", "twitter:title", fullTitle);
    setMeta("name", "twitter:description", summary);

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = url;
  }, [title, description, pathname]);
};
