import type { MetadataRoute } from "next";
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: "https://prem-portfolio-phi.vercel.app", lastModified: new Date() }];
}
