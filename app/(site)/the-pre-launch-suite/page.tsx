import type { Metadata } from "next";
import { PreLaunchSuitePageContent } from "@/components/services/PreLaunchSuitePageContent";
import { marketingMetadata } from "@/lib/marketing-seo";

export const metadata: Metadata = marketingMetadata({
  title: "The Pre-Launch Suite | Brand, Website & Social Launch Package UK",
  description:
    "Everything you need to launch your business in one package: branding, website and social media setup for female-led businesses across the UK.",
  path: "/the-pre-launch-suite",
});

export default function PreLaunchPage() {
  return <PreLaunchSuitePageContent />;
}
