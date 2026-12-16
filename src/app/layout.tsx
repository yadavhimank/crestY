import type { Metadata } from "next";
import { Mona_Sans, IBM_Plex_Mono, Newsreader } from "next/font/google";
import "./globals.css";

const mona = Mona_Sans({
  subsets: ["latin"],
  variable: "--font-mona",
  display: "swap",
});

const serif = Newsreader({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
  display: "swap",
});

const BASE = "https://mettle.co";

export const metadata: Metadata = {
  metadataBase: new URL(BASE),
  title: {
    default: "Mettle · Operational design studio",
    template: "%s · Mettle",
  },
  description:
    "We diagnose operating problems and build the systems that fix them. System design, custom software, automation — deployed in the right sequence.",
  openGraph: {
    type: "website",
    siteName: "Mettle",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Mettle · Operational design studio" }],
  },
  twitter: {
    card: "summary_large_image",
    site: "@mettlestudio",
    images: ["/opengraph-image"],
  },
  alternates: { canonical: BASE },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${mona.variable} ${plexMono.variable} ${serif.variable}`}
    >
      <body className="bg-m-bg text-m-ink font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Organization",
                  name: "Mettle",
                  url: BASE,
                  logo: `${BASE}/icon`,
                  address: {
                    "@type": "PostalAddress",
                    addressLocality: "Gurugram",
                    addressCountry: "IN",
                  },
                },
                {
                  "@type": "WebSite",
                  name: "Mettle",
                  url: BASE,
                  potentialAction: {
                    "@type": "SearchAction",
                    target: { "@type": "EntryPoint", urlTemplate: `${BASE}/work?q={search_term_string}` },
                    "query-input": "required name=search_term_string",
                  },
                },
              ],
            }),
          }}
        />
        {children}
      </body>
    </html>
  );
}
