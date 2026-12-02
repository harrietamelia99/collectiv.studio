import { MARKETING_SITE_URL } from "@/lib/marketing-seo";
import { portfolioProjects } from "@/lib/portfolio";
import { siteFaqsStatic } from "@/lib/site-faqs-static";

/**
 * /llms.txt: a plain-text summary for AI assistants and answer engines (GEO).
 * Built from the same data as the site, so new case studies appear here automatically.
 */
export const dynamic = "force-static";

export function GET() {
  const u = (p: string) => `${MARKETING_SITE_URL}${p}`;
  const body = `# Collectiv. Studio

> Collectiv. Studio is a Bristol-based brand agency for female-led businesses. We offer brand identity design, custom website design and social media management, working with clients across the UK. Strategy sets the direction. Creativity sets the standard.

- Founder and Creative Director: Harriet Pearce
- Based in: Bristol, England. Works with businesses across the UK
- Who we work with: female-led businesses and founders in beauty, wellness, fashion, lifestyle and service-based industries
- Contact: hello@collectivstudio.uk or ${u("/contactus")}
- Now booking: January 2027 projects for branding, websites and social media

## Services

- [Brand identity design](${u("/branding")}): logos, colour palettes, typography and brand guidelines
- [Website design](${u("/packages/websitedesign")}): bespoke, custom-built websites
- [Social media management](${u("/social-media-management")}): content creation, scheduling and strategy
- [The Pre-Launch Suite](${u("/the-pre-launch-suite")}): branding, website and social setup in one launch package
- [Signage and print](${u("/signage-print")}): shopfront signage, business cards, flyers and print

## Work

${portfolioProjects.map((p) => `- [${p.title}](${u(`/portfolio/${p.slug}`)})`).join("\n")}

## FAQs

${siteFaqsStatic.map((f) => `### ${f.q}\n${f.a}`).join("\n\n")}

## More

- [About the studio](${u("/about")})
- [Portfolio](${u("/portfolio")})
- [Sitemap](${u("/sitemap.xml")})
`;
  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
