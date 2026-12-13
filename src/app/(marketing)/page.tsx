import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/landing/Hero";
import AssetMarquee from "@/components/landing/AssetMarquee";
import Infrastructure from "@/components/landing/Infrastructure";
import UseCases from "@/components/landing/UseCases";
import Developers from "@/components/landing/Developers";
import Features from "@/components/landing/Features";
// Waitlist section hidden for now — uncomment this and <Waitlist /> below to bring it back.
// import Waitlist from "@/components/landing/Waitlist";
import Footer from "@/components/layout/Footer";
import type { Metadata } from "next";
import { DOCS_URL } from "@/lib/constants/links";
import {
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_TITLE,
  SITE_URL,
} from "@/lib/constants/site";

// The homepage is the canonical page for the brand. openGraph is restated in
// full on purpose: Next.js replaces a nested metadata object rather than
// merging it, so setting only `url` here would drop the layout's title,
// description and site name from the homepage's share card.
export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: SITE_NAME,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    locale: "en_NG",
  },
};

/**
 * Structured data (schema.org). Organization tells Google the brand's name,
 * site and logo — the logo it may show beside results — and WebSite names the
 * site for the search result header. The logo points at the square icon, as
 * Google requires a crawlable image of at least 112×112. The legal name and
 * contact emails match the footer.
 *
 * No sameAs social profiles: add them once the accounts exist, as they help
 * Google tie the brand together.
 */
const STRUCTURED_DATA = [
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    legalName: "Dexxify Ltd",
    url: SITE_URL,
    logo: `${SITE_URL}/dexxify-icon.png`,
    description: SITE_DESCRIPTION,
    email: "hello@dexxify.com",
    contactPoint: [
      { "@type": "ContactPoint", contactType: "customer support", email: "support@dexxify.com" },
      { "@type": "ContactPoint", contactType: "compliance", email: "compliance@dexxify.com" },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: SITE_URL,
  },
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: SITE_NAME,
    url: SITE_URL,
    description: SITE_DESCRIPTION,
    isPartOf: { "@type": "WebSite", url: SITE_URL },
    relatedLink: DOCS_URL,
  },
];

export default function Home() {
  return (
    <main className="bg-background text-foreground min-h-screen">
      <script
        type="application/ld+json"
        // "<" is escaped so the JSON can never close the script tag early.
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(STRUCTURED_DATA).replace(/</g, "\\u003c"),
        }}
      />
      <Navbar />
      <Hero />
      <Infrastructure />
      <AssetMarquee />
      <UseCases />
      <Developers />
      <Features />
      {/* <Waitlist /> */}
      <Footer />
    </main>
  );
}
