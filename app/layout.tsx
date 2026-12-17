import "./globals.css";

import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Metadata } from "next";
import { JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { ThemeProvider } from "next-themes";

import CopyCodeClient from "@/src/features/portfolio/components/blog/CopyCodeClient";
import QueryProvider from "@/src/shared/components/providers/QueryProvider";
import {
  GROUND_KEY,
  SITE_AUTHOR,
  SITE_NAME,
  SITE_URL,
} from "@/src/shared/lib/constants";
import { personJsonLd, websiteJsonLd } from "@/src/shared/lib/seo";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Ihsan Nurul Habib - Frontend Developer",
  description:
    "Personal portfolio of Ihsan Nurul Habib, a frontend developer specializing in Next.js, React, and modern web technologies.",
  authors: [{ name: SITE_AUTHOR }],
  keywords: [
    "Ihsan Nurul Habib",
    "Frontend Developer",
    "React Developer",
    "Next.js Developer",
    "Web Developer Portfolio",
  ],
  alternates: {
    canonical: "/",
    types: { "application/rss+xml": `${SITE_URL}/feed.xml` },
  },
  openGraph: {
    title: "Ihsan Nurul Habib - Frontend Developer",
    description:
      "Personal portfolio of Ihsan Nurul Habib, a frontend developer specializing in Next.js, React, and modern web technologies.",
    url: SITE_URL,
    siteName: SITE_NAME,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ihsan Nurul Habib - Frontend Developer",
    description:
      "Personal portfolio of Ihsan Nurul Habib, a frontend developer specializing in Next.js, React, and modern web technologies.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${jakarta.variable} ${jetbrainsMono.variable}`}
      // Without an inline name, React cancels the root animation PageTransition needs.
      style={{ viewTransitionName: "root" }}
      suppressHydrationWarning
    >
      <head>
        {/* Before first paint, so a reload does not flash the default colour. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var g=sessionStorage.getItem("${GROUND_KEY}");if(g)document.documentElement.dataset.ground=g}catch(e){}`,
          }}
        />
        <script
          id="ld-person"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(
              personJsonLd({
                name: SITE_AUTHOR,
                url: SITE_URL,
                jobTitle: "Frontend Developer",
                sameAs: [
                  "https://github.com/ihsaninh",
                  "https://www.linkedin.com/in/ihsaninh",
                ],
              }),
            ),
          }}
        />
        <script
          id="ld-website"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(
              websiteJsonLd({
                url: SITE_URL,
                name: SITE_NAME,
                publisherName: SITE_AUTHOR,
              }),
            ),
          }}
        />
      </head>
      <body>
        <QueryProvider>
          <ThemeProvider
            attribute="class"
            defaultTheme="light"
            enableSystem={false}
            disableTransitionOnChange
          >
            <CopyCodeClient />
            {children}
            <Analytics />
            <SpeedInsights />
          </ThemeProvider>
        </QueryProvider>
      </body>
    </html>
  );
}
