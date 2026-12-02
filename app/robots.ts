import type { MetadataRoute } from "next";
import { MARKETING_SITE_URL } from "@/lib/marketing-seo";

const PRIVATE_PATHS = ["/portal/", "/api/", "/admin", "/preview/", "/hotels/"];

/** AI search / answer-engine crawlers we want to be able to read and cite the marketing site (GEO). */
const AI_CRAWLERS = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot-Extended",
  "Bingbot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: PRIVATE_PATHS },
      { userAgent: AI_CRAWLERS, allow: "/", disallow: PRIVATE_PATHS },
    ],
    sitemap: `${MARKETING_SITE_URL}/sitemap.xml`,
    host: MARKETING_SITE_URL,
  };
}
