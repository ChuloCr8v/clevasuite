import type { Metadata } from "next";
import "./globals.css";
import { Lexend_Deca } from "next/font/google";
import { Providers } from "./utils/providers";
import { Suspense } from "react";
import React from "react";
import Loading from "./loading";

export const raleway = Lexend_Deca({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700", "800"],
  display: "swap",
  variable: "--font-raleway",
});

export const metadata: Metadata = {
  title: {
    default: "Price Wars — AI-Powered Amazon Product Scraper & Market Analyzer",
    template: "%s | Price Wars",
  },
  description:
    "Price Wars combines intelligent scraping with AI analytics to help you uncover winning Amazon products, analyze competitors, and generate data-driven insights — all in one simple dashboard.",
  keywords: [
    "AI Amazon scraper",
    "AI ecommerce tool",
    "Amazon product analyzer",
    "AI price tracker",
    "Amazon competitor analysis",
    "AI data scraper",
    "Price Wars",
    "AI-powered product research",
    "Bonaventure Nkematu",
  ],
  authors: [
    {
      name: "Bonaventure Nkematu",
      url: "https://cleverdeveloper360.vercel.app",
    },
  ],
  creator: "Bonaventure Nkematu",
  publisher: "Price Wars",
  metadataBase: new URL("https://yourdomain.com"), // replace with your real domain
  openGraph: {
    title: "Price Wars — AI-Powered Amazon Product Scraper & Market Analyzer",
    description:
      "Scrape Amazon products, analyze competitors, and get AI-generated insights to stay ahead of the market. Export clean, structured data with one click.",
    url: "https://yourdomain.com",
    siteName: "Price Wars",
    images: [
      {
        url: "/og-pricewars.png",
        width: 1200,
        height: 630,
        alt: "Price Wars - AI Amazon Scraper and Analyzer",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Price Wars — AI-Powered Amazon Product Scraper & Market Analyzer",
    description:
      "Harness the power of AI to scrape, analyze, and visualize Amazon product data effortlessly. Smarter insights. Faster decisions.",
    creator: "@clevadev360",
    images: ["/og-pricewars.png"],
  },
  category: "AI Tools, Ecommerce, SaaS, Web Scraper",
  generator: "Next.js + Tailwind + Framer Motion",
  themeColor: "#0f172a",
  manifest: "/site.webmanifest",
  alternates: {
    canonical: "https://yourdomain.com",
  },
};
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const Layout = React.lazy(() => import("./layout/layout"));

  return (
    <html suppressHydrationWarning lang="en" className={raleway.className}>
      <body>
        <Providers>
          <Suspense
            fallback={
              <p className="p-8">
                <Loading />
              </p>
            }
          >
            <Layout>{children}</Layout>
          </Suspense>
        </Providers>
      </body>
    </html>
  );
}
