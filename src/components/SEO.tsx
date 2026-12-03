import { useEffect } from "react";
import { SITE } from "../data";

interface SeoProps {
  title: string;
  description: string;
  keywords?: string;
  image?: string;
  path?: string;
  /** Additional JSON-LD objects to inject for this page */
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
}

function upsert(attr: "name" | "property", key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

/** Client-side SEO manager — synchronises title, meta, OG, Twitter and JSON-LD per route. */
export default function SEO({ title, description, keywords, image, path = "/", jsonLd }: SeoProps) {
  useEffect(() => {
    //const url = new URL(`#${path}`, SITE.url).toString();
    const url = `${SITE.url}${path.replace(/^\//, "")}`;
    document.title = title;

    upsert("name", "description", description);
    if (keywords) upsert("name", "keywords", keywords);
    upsert("name", "author", SITE.name);
    upsert("name", "robots", "index, follow, max-image-preview:large");

    upsert("property", "og:title", title);
    upsert("property", "og:description", description);
    upsert("property", "og:type", "website");
    upsert("property", "og:site_name", SITE.name);
    upsert("property", "og:locale", "en_IN");
    upsert("property", "og:url", url);
    upsert("property", "og:image", image ?? SITE.ogImage);

    upsert("name", "twitter:card", "summary_large_image");
    upsert("name", "twitter:title", title);
    upsert("name", "twitter:description", description);
    upsert("name", "twitter:image", image ?? SITE.ogImage);

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = url;

    let ld = document.head.querySelector<HTMLScriptElement>("#route-jsonld");
    if (jsonLd) {
      if (!ld) {
        ld = document.createElement("script");
        ld.type = "application/ld+json";
        ld.id = "route-jsonld";
        document.head.appendChild(ld);
      }
      ld.textContent = JSON.stringify(jsonLd);
    } else if (ld) {
      ld.remove();
    }

    return () => {
      document.getElementById("route-jsonld")?.remove();
    };
  }, [title, description, keywords, image, path, jsonLd]);

  return null;
}
