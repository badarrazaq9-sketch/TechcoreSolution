import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

// Crawler access (2026-12-28): every search, social and AI crawler is
// explicitly allowed on public pages. Private paths stay disallowed
// for all of them, exactly as for the wildcard rule.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/"],
      },
      {
        userAgent: [
        "Googlebot",
        "Googlebot-Image",
        "Googlebot-News",
        "Googlebot-Video",
        "Storebot-Google",
        "Google-InspectionTool",
        "GoogleOther",
        "Google-Extended",
        "Bingbot",
        "DuckDuckBot",
        "Applebot",
        "Applebot-Extended",
        "YandexBot",
        "Baiduspider",
        "PetalBot",
        "Slurp",
        "meta-webindexer",
        "meta-externalagent",
        "facebookexternalhit",
        "Twitterbot",
        "LinkedInBot",
        "Discordbot",
        "TelegramBot",
        "WhatsApp",
        "Pinterestbot",
        "Slackbot",
        "GPTBot",
        "OAI-SearchBot",
        "ChatGPT-User",
        "ClaudeBot",
        "Claude-User",
        "Claude-SearchBot",
        "anthropic-ai",
        "PerplexityBot",
        "Perplexity-User",
        "CCBot",
        "Bytespider",
        "Amazonbot",
        "cohere-ai",
        "Diffbot",
        "AI2Bot",
        "Timpibot",
        "YouBot",
        "MistralAI-User",
        ],
        allow: "/",
        disallow: ["/api/"],
      },
    ],
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
