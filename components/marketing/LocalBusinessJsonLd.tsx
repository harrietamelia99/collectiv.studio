import { MARKETING_SITE_URL } from "@/lib/marketing-seo";
import { siteInstagramHref } from "@/lib/site";

const ORG_ID = `${MARKETING_SITE_URL}/#organization`;

/**
 * Homepage structured data: the studio as a ProfessionalService (a LocalBusiness subtype)
 * plus the WebSite node. Helps Google and AI answer engines describe who we are and who we serve.
 */
function buildSchema() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfessionalService",
        "@id": ORG_ID,
        name: "Collectiv. Studio",
        alternateName: "Collectiv Studio",
        slogan: "Strategy sets the direction. Creativity sets the standard.",
        description:
          "Collectiv. Studio is a Bristol-based brand agency for female-led businesses, offering brand identity design, custom website design and social media management to clients across the UK.",
        url: MARKETING_SITE_URL,
        logo: `${MARKETING_SITE_URL}/apple-touch-icon.png`,
        image: `${MARKETING_SITE_URL}/og-collectiv-studio.png`,
        email: "hello@collectivstudio.uk",
        founder: { "@type": "Person", name: "Harriet Pearce", jobTitle: "Founder and Creative Director" },
        address: {
          "@type": "PostalAddress",
          addressLocality: "Bristol",
          addressRegion: "England",
          addressCountry: "GB",
        },
        areaServed: { "@type": "Country", name: "United Kingdom" },
        audience: { "@type": "BusinessAudience", audienceType: "Female-led businesses and founders" },
        knowsAbout: [
          "Brand identity design",
          "Brand strategy",
          "Website design",
          "Next.js websites",
          "Shopify",
          "Squarespace",
          "Social media management",
          "Content creation",
          "Signage and print design",
        ],
        sameAs: [siteInstagramHref(), "https://www.linkedin.com/company/collectivstudio"],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Services",
          itemListElement: [
            { name: "Brand identity design", url: `${MARKETING_SITE_URL}/branding` },
            { name: "Website design", url: `${MARKETING_SITE_URL}/packages/websitedesign` },
            { name: "Social media management", url: `${MARKETING_SITE_URL}/social-media-management` },
            { name: "The Pre-Launch Suite", url: `${MARKETING_SITE_URL}/the-pre-launch-suite` },
            { name: "Signage and print", url: `${MARKETING_SITE_URL}/signage-print` },
          ].map((s) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: s.name, url: s.url, provider: { "@id": ORG_ID } },
          })),
        },
      },
      {
        "@type": "WebSite",
        "@id": `${MARKETING_SITE_URL}/#website`,
        url: MARKETING_SITE_URL,
        name: "Collectiv. Studio",
        inLanguage: "en-GB",
        publisher: { "@id": ORG_ID },
      },
    ],
  };
}

export function LocalBusinessJsonLd() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(buildSchema()) }}
    />
  );
}
