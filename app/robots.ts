import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: "https://highlevel.mk/sitemap.xml",
    host: "https://highlevel.mk",
  };
}
