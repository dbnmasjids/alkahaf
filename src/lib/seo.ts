import { articles, audioTracks, notices, publications, welfareProjects } from "@/data/siteContent";

export const SITE_URL = "https://alkahafpublications.org";
export const SITE_NAME = "Al Kaḥaf Publications";
export const HOME_TITLE = `${SITE_NAME} | Islamic articles, e-books and lectures`;
export const HOME_DESCRIPTION =
  "Free Islamic articles, e-books and audio lectures from Al Kaḥaf Publications in Lusaka, Zambia. Read online, download, listen, and support community welfare projects.";
export const SITE_IMAGE = `${SITE_URL}/images/og-image.jpg`;
export const SITE_IMAGE_ALT = "Al Kaḥaf Publications – Wisdom for the Mind, Light for the Soul";
export const SITE_LOGO = `${SITE_URL}/icons/icon-512.png`;

const ORG_ID = `${SITE_URL}/#organization`;
const SITE_ID = `${SITE_URL}/#website`;
const PAGE_JSON_ID = "page-jsonld";

const pageUrl = (pathname: string) => `${SITE_URL}${pathname === "/" ? "/" : pathname.replace(/\/+$/, "")}`;

const orgRef = { "@id": ORG_ID };

const toIsoDuration = (value: string) => {
  const parts = value.split(":").map(Number);
  if (parts.some((part) => Number.isNaN(part))) return undefined;
  if (parts.length === 3) return `PT${parts[0]}H${parts[1]}M${parts[2]}S`;
  if (parts.length === 2) return `PT${parts[0]}M${parts[1]}S`;
  return undefined;
};

const asList = (name: string, items: Record<string, unknown>[]) => ({
  "@type": "ItemList",
  name,
  numberOfItems: items.length,
  itemListElement: items.map((item, index) => ({
    "@type": "ListItem",
    position: index + 1,
    item,
  })),
});

const breadcrumbs = (pathname: string, title: string) => ({
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
    ...(pathname === "/" ? [] : [{ "@type": "ListItem", position: 2, name: title, item: pageUrl(pathname) }]),
  ],
});

/** Page-specific structured data. Organization and WebSite stay in index.html. */
const pageJsonLd = (pathname: string, title: string, description: string) => {
  const url = pageUrl(pathname);
  const isHome = pathname === "/";
  const collection =
    pathname === "/islamic-insights" ||
    pathname === "/audio-library" ||
    pathname === "/notices" ||
    pathname === "/welfare-projects";

  const extra =
    pathname === "/islamic-insights"
      ? [
          asList(
            "Islamic articles",
            articles.map((item) => ({
              "@type": "Article",
              headline: item.title,
              description: item.excerpt,
              url: item.pdfFile,
              encodingFormat: "application/pdf",
              author: orgRef,
              publisher: orgRef,
              ...(item.publishDate ? { datePublished: item.publishDate } : {}),
            })),
          ),
          asList(
            "Islamic e-books",
            publications.map((item) => ({
              "@type": "Book",
              name: item.title,
              description: item.description,
              url: item.pdfFile,
              encodingFormat: "application/pdf",
              author: orgRef,
              publisher: orgRef,
              ...(item.pages ? { numberOfPages: item.pages } : {}),
            })),
          ),
        ]
      : pathname === "/audio-library"
        ? [
            asList(
              "Islamic audio lectures",
              audioTracks.map((item) => {
                const duration = toIsoDuration(item.duration);
                return {
                  "@type": "AudioObject",
                  name: item.title,
                  description: item.description,
                  contentUrl: item.audioFileUrl,
                  encodingFormat: "audio/mpeg",
                  author: item.speaker,
                  publisher: orgRef,
                  ...(duration ? { duration } : {}),
                };
              }),
            ),
          ]
        : pathname === "/notices"
          ? [
              asList(
                "Notices and announcements",
                notices.filter((item) => item.is_active).map((item) => ({
                  "@type": "NewsArticle",
                  headline: item.title,
                  description: item.description,
                  image: item.poster_url,
                  publisher: orgRef,
                  ...(item.event_date ? { datePublished: item.event_date } : {}),
                })),
              ),
            ]
          : pathname === "/welfare-projects"
            ? [
                asList(
                  "Welfare projects",
                  welfareProjects.map((item) => ({
                    "@type": "Project",
                    name: item.title,
                    description: item.description,
                    ...(item.location ? { location: item.location } : {}),
                    funder: orgRef,
                  })),
                ),
              ]
            : isHome
              ? [
                  asList("Site sections", [
                    { "@type": "WebPage", name: "Islamic Insights", url: `${SITE_URL}/islamic-insights`, description: "Islamic articles and e-books" },
                    { "@type": "WebPage", name: "Audio Library", url: `${SITE_URL}/audio-library`, description: "Islamic lectures and talks" },
                    { "@type": "WebPage", name: "Notices", url: `${SITE_URL}/notices`, description: "Programmes and announcements" },
                    { "@type": "WebPage", name: "Welfare Projects", url: `${SITE_URL}/welfare-projects`, description: "Community welfare in Zambia" },
                  ]),
                ]
              : [];

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": collection ? "CollectionPage" : "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: title,
        description,
        inLanguage: "en",
        isPartOf: { "@id": SITE_ID },
        about: orgRef,
        publisher: orgRef,
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: SITE_IMAGE,
          contentUrl: SITE_IMAGE,
          width: 1200,
          height: 630,
          caption: SITE_IMAGE_ALT,
        },
        image: SITE_IMAGE,
      },
      breadcrumbs(pathname, title),
      ...extra,
    ],
  };
};

export const setPageJsonLd = (pathname: string, title: string, description: string) => {
  let script = document.getElementById(PAGE_JSON_ID) as HTMLScriptElement | null;
  if (!script) {
    script = document.createElement("script");
    script.id = PAGE_JSON_ID;
    script.type = "application/ld+json";
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(pageJsonLd(pathname, title, description));
};
