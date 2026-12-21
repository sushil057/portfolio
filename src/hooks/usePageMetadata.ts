import { useEffect } from "react";

type PageMetadataOptions = {
  title: string;
  description: string;
  type?: "website" | "article";
  structuredData?: Record<string, unknown>;
};

function setMeta(selector: string, value: string) {
  let element = document.querySelector<HTMLMetaElement>(selector);
  if (!element) {
    element = document.createElement("meta");
    const attribute = selector.startsWith('meta[name="') ? "name" : "property";
    const key = selector.match(/["']([^"']+)["']/)?.[1];
    if (key) element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute("content", value);
}

export function usePageMetadata({
  title,
  description,
  type = "website",
  structuredData,
}: PageMetadataOptions) {
  const structuredDataJson = structuredData ? JSON.stringify(structuredData) : undefined;

  useEffect(() => {
    const fullTitle = `${title} | Shushil Tiwari`;
    document.title = fullTitle;
    setMeta('meta[name="description"]', description);
    setMeta('meta[property="og:title"]', fullTitle);
    setMeta('meta[property="og:description"]', description);
    setMeta('meta[property="og:type"]', type);
    setMeta('meta[property="og:image"]', "/social-preview.svg");
    setMeta('meta[name="twitter:card"]', "summary_large_image");
    setMeta('meta[name="twitter:title"]', fullTitle);
    setMeta('meta[name="twitter:description"]', description);
    setMeta('meta[name="twitter:image"]', "/social-preview.svg");

    if (structuredDataJson) {
      const script = document.createElement("script");
      script.id = "page-structured-data";
      script.type = "application/ld+json";
      script.textContent = structuredDataJson;
      document.head.appendChild(script);

      return () => {
        script.remove();
      };
    }
  }, [description, structuredDataJson, title, type]);
}
