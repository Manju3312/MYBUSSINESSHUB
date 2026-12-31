import type { MetadataRoute } from "next";

// Demo is kept private (noindex) until client approval.
// Update to allow: "/" and reference sitemap once live on www.smabusinesshub.com.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      disallow: "/",
    },
    sitemap: "https://www.smabusinesshub.com/sitemap.xml",
  };
}
