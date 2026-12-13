import type { Metadata } from "next";
import "./globals.css";
import { Toaster } from "sonner";
import QueryProvider from "@/providers/QueryProvider";
import {
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_TITLE,
  SITE_URL,
} from "@/lib/constants/site";
// TT Interphases Pro is disabled until a licensed copy is available — see src/fonts/README.md
// import { ttInterphases, ttInterphasesMono } from '@/fonts';

/**
 * Site-wide SEO defaults.
 *
 * - metadataBase makes every relative URL (canonical, og:image, icons) absolute.
 *   Without it Open Graph images resolve to localhost and social cards break.
 * - The icon is favicon.ico in this folder, which Next links automatically.
 *   The share card image is public/share-image.png.
 * - Pages inherit the default title; the template names any page that sets
 *   its own title as "<page> - Dexxify".
 */
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: `%s - ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: [
    "crypto payments Nigeria",
    "accept crypto payments",
    "crypto payment gateway",
    "USDT to Naira",
    "crypto to Naira",
    "crypto payouts",
    "crypto invoices",
    "payment links",
    "stablecoin payments",
  ],
  // No canonical here: set in a root layout it would apply to every page and
  // tell Google /login and /register duplicate the homepage. The homepage
  // declares its own in (marketing)/page.tsx.
  // No title or description in openGraph or twitter: Next then fills them from
  // each page's own, so a shared link names the page it opens. A page that
  // declares its own openGraph replaces this block, image included.
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    locale: "en_NG",
    images: [{ url: "/share-image.png", width: 1200, height: 630, alt: SITE_NAME }],
  },
  twitter: { card: "summary_large_image" },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // data-scroll-behavior tells the App Router that the `scroll-behavior:
    // smooth` in globals.css is deliberate. It then disables smooth scrolling
    // for route transitions only, so navigation doesn't animate a scroll up
    // the outgoing page, while in-page anchor links keep gliding.
    // suppressHydrationWarning: browser extensions (screen recorders, password
    // managers, translators) stamp attributes on <html> before React loads.
    // It only ignores attribute differences on this one element, not children.
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <body className="min-h-screen antialiased bg-background text-foreground">
        <QueryProvider>{children}</QueryProvider>
        <Toaster
          theme="light"
          position="top-right"
          toastOptions={{
            style: {
              background: "var(--background)",
              border: "1px solid var(--border)",
              color: "var(--foreground)",
            },
          }}
        />
      </body>
    </html>
  );
}
