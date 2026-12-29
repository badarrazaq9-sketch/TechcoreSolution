import type { MetadataRoute } from "next";
import { blogPosts } from "@/lib/blog";
import { services, site } from "@/lib/site";
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/about", "/services", ...services.map(s=>`/services/${s.slug}`), "/work", "/portfolio", "/blog", ...blogPosts.map(p=>`/blog/${p.slug}`), "/pricing", "/contact", "/questionnaire", "/complaint", "/refund-request", "/company-information", "/refund-policy", "/cancellation-policy", "/delivery-policy", "/privacy-policy", "/gdpr", "/terms-of-service", "/cookie-policy", "/licenses"];
  return paths.map(path=>({ url: `${site.url}${path}`, lastModified: new Date(path.startsWith("/blog") ? "2026-12-30" : "2026-12-26"), changeFrequency: path===""||path==="/blog"?"weekly":"monthly", priority: path===""?1:path==="/blog"?0.8:path.startsWith("/blog/")?0.7:path.startsWith("/services")?0.8:0.6 }));
}
