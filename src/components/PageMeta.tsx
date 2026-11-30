import { useEffect } from "react";

// Verified published origin; keep canonical URLs independent of preview hosts.
const siteUrl = "https://supercut-website.replit.app";

type PageMetaProps = {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
};

export function PageMeta({ title, description, path, type = "website" }: PageMetaProps) {
  useEffect(() => {
    const pageTitle = `${title} | Supercut Studios`;
    const url = new URL(`${import.meta.env.BASE_URL}${path.replace(/^\//, "")}`, siteUrl).href;
    const image = new URL(`${import.meta.env.BASE_URL}opengraph.jpg`, siteUrl).href;
    document.title = pageTitle;

    const setMeta = (attribute: "name" | "property", key: string, content: string) => {
      let tag = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
      if (!tag) {
        tag = document.createElement("meta");
        tag.setAttribute(attribute, key);
        document.head.appendChild(tag);
      }
      tag.content = content;
    };

    setMeta("name", "description", description);
    setMeta("property", "og:title", pageTitle);
    setMeta("property", "og:description", description);
    setMeta("property", "og:type", type);
    setMeta("property", "og:url", url);
    setMeta("property", "og:image", image);
    setMeta("name", "twitter:card", "summary_large_image");
    setMeta("name", "twitter:title", pageTitle);
    setMeta("name", "twitter:description", description);
    setMeta("name", "twitter:image", image);

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = url;
  }, [title, description, path, type]);

  return null;
}
