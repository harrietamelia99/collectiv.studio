import type { Metadata } from "next";
import { BrandingPageContent } from "@/components/services/BrandingPageContent";
import { marketingMetadata } from "@/lib/marketing-seo";

export const metadata: Metadata = marketingMetadata({
  title: "Brand Identity Design UK | Collectiv. Studio",
  description:
    "Strategic brand identity design for female-led businesses across the UK. Logos, colour palettes, typography and brand guidelines, designed in our Bristol studio.",
  path: "/branding",
});

export default function BrandingPage() {
  return <BrandingPageContent />;
}
