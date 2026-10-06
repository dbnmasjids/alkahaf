import { useEffect } from "react";

const SITE_NAME = "Al Kaḥaf Publications";
/** Same as the <title> in index.html. */
const HOME_TITLE = `${SITE_NAME} - Wisdom for the Mind, Light for the Soul`;

/** Browser tab, history and search-result title; the homepage passes nothing. */
export const usePageTitle = (pageTitle?: string) => {
  useEffect(() => {
    document.title = pageTitle ? `${pageTitle} – ${SITE_NAME}` : HOME_TITLE;
  }, [pageTitle]);
};
