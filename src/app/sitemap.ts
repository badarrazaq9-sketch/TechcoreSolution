import type { MetadataRoute } from "next";
import { services, site } from "@/lib/site";
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/about", "/services", ...services.map(s=>`/services/${s.slug}`), "/work", "/portfolio", "/pricing", "/contact", "/questionnaire", "/complaint", "/refund-request", "/company-information", "/refund-policy", "/cancellation-policy", "/delivery-policy", "/privacy-policy", "/gdpr", "/terms-of-service", "/cookie-policy", "/licenses"];
  return paths.map(path=>({ url: `${site.url}${path}`, lastModified: new Date("2026-12-26"), changeFrequency: path===""?"weekly":"monthly", priority: path===""?1:path.startsWith("/services")?0.8:0.6 }));
}
