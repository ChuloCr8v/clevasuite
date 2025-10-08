import type { Metadata } from "next";
import "./globals.css";
import { Raleway } from "next/font/google";
import { Providers } from "./utils/providers";
import { Suspense } from "react";
import React from "react";
import Loading from "./loading";

const raleway = Raleway({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700", "800"],
  display: "swap",
  variable: "--font-raleway",
});

export const metadata: Metadata = {
  title: {
    default: "AI Studio — Convert, Caption & Create in Seconds",
    template: "%s | Cleva Studio",
  },
  description:
    "Cleva Studio is your all-in-one online tool for creators. Instantly convert videos to voice, auto-generate captions, and turn text into podcasts — no downloads, no setup, just pure creativity powered by AI.",
  keywords: [
    "AI video tools",
    "AI voice generator",
    "auto captions",
    "text to podcast",
    "video to audio",
    "AI studio",
    "video transcription",
    "subtitle generator",
    "content creator tools",
    "Bonaventure Nkematu",
  ],
  authors: [
    {
      name: "Bonaventure Nkematu",
      url: "https://cleverdeveloper360.vercel.app",
    },
  ],
  creator: "Bonaventure Nkematu",
  publisher: "AI Studio",
  metadataBase: new URL("https://yourdomain.com"),
  openGraph: {
    title: "AI Studio — Convert, Caption & Create in Seconds",
    description:
      "Turn videos into audio, add AI-powered captions, or transform text into podcasts — all from one clean, fast web app.",
    url: "https://yourdomain.com",
    siteName: "AI Studio",
    images: [
      {
        url: "/og-image.png", // Place this image in your /public folder
        width: 1200,
        height: 630,
        alt: "AI Studio - All-in-One AI Media Toolkit",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Studio — Convert, Caption & Create in Seconds",
    description:
      "One simple app for creators: convert videos to voice, add captions, or create podcasts from text using AI.",
    creator: "@clevadev360", // replace with your Twitter/X handle if available
    images: ["/og-image.png"],
  },
  category: "AI Tools, SaaS, Creator Tools",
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
