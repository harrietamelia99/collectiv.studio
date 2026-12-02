import type { Metadata } from "next";
import { WebsiteDesignPageContent } from "@/components/services/WebsiteDesignPageContent";
import { marketingMetadata } from "@/lib/marketing-seo";

export const metadata: Metadata = marketingMetadata({
  title: "Custom Website Design UK | Collectiv. Studio",
  description:
    "Bespoke website design and development for female-led businesses across the UK. Fast, beautiful custom websites built to grow with you. Designed in Bristol.",
  path: "/packages/websitedesign",
});

export default function WebsiteDesignPage() {
  return <WebsiteDesignPageContent />;
}
