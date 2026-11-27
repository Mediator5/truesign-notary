import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/services", "/service-areas", "/pricing", "/about", "/faq", "/book", "/contact"];
  return routes.map((r) => ({ url: `${site.url}${r}`, lastModified: new Date(), changeFrequency: "monthly", priority: r === "" ? 1 : r === "/book" ? 0.9 : 0.7 }));
}
