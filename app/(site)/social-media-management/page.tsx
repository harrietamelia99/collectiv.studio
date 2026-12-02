import type { Metadata } from "next";
import { SocialMediaPageContent } from "@/components/services/SocialMediaPageContent";
import { marketingMetadata } from "@/lib/marketing-seo";

export const metadata: Metadata = marketingMetadata({
  title: "Social Media Management UK | Collectiv. Studio",
  description:
    "Done-for-you social media management for female-led businesses across the UK. Content creation, scheduling and strategy so you show up consistently online.",
  path: "/social-media-management",
});

export default function SocialMediaPage() {
  return <SocialMediaPageContent />;
}
