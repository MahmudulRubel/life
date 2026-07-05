import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";

import "@/app/globals.css";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { ThemeProvider } from "@/components/layout/theme-provider";
import { pickDailyDeal } from "@/lib/daily-deal";
import { posts } from "@/data/posts";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://www.lifetimedealreview.xyz"),
  title: {
    default: "Lifetime Deals Review",
    template: "%s | Lifetime Deals Review",
  },
  description:
    "Honest SaaS lifetime deal reviews, ratings, and buying guides for founders and creators.",
  icons: {
    icon: [
      { url: "/favicon.ico", type: "image/x-icon" },
      { url: "/icon.png", sizes: "32x32", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  manifest: "/site.webmanifest",
  openGraph: {
    siteName: "Lifetime Deals Review",
    title: "Lifetime Deals Review",
    description:
      "Honest SaaS lifetime deal reviews, ratings, and buying guides for founders and creators.",
    url: "https://www.lifetimedealreview.xyz",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "https://www.lifetimedealreview.xyz/og-image.png",
        width: 1200,
        height: 630,
        alt: "Lifetime Deals Review",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Lifetime Deals Review",
    description:
      "Honest SaaS lifetime deal reviews, ratings, and buying guides for founders and creators.",
    images: ["https://www.lifetimedealreview.xyz/twitter-image.png"],
  },
  alternates: {
    languages: { en: "https://www.lifetimedealreview.xyz" },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const deal = pickDailyDeal(posts);

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/icon.png" type="image/png" sizes="32x32" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" sizes="180x180" />
        <link rel="manifest" href="/site.webmanifest" />
        <link rel="preconnect" href="https://s3.us-west-2.amazonaws.com" />
        <link rel="preconnect" href="https://appsumo2-cdn.appsumo.com" />
      </head>
      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-primary-foreground"
          >
            Skip to content
          </a>
          <div className="min-h-screen bg-background">
            <SiteHeader
              dailyDeal={
                deal
                  ? { title: deal.title, slug: deal.slug, price: deal.price }
                  : undefined
              }
            />
            <main id="main-content">{children}</main>
            <SiteFooter />
          </div>
        </ThemeProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
