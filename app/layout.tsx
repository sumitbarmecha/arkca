import type { Metadata, Viewport } from "next";
import {
  Cormorant_Garamond,
  DM_Serif_Display,
  Forum,
  Fraunces,
  Instrument_Serif,
  Inter,
  Libre_Baskerville,
  Playfair_Display,
  Source_Serif_4,
} from "next/font/google";
import { AnalyticsEvents } from "@/components/analytics/AnalyticsEvents";
import { GtmHead, GtmNoScript } from "@/components/analytics/GoogleTagManager";
import { JsonLd } from "@/components/seo/JsonLd";
import { PublicOnly } from "@/components/layout/PublicOnly";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { DEFAULT_PALETTE, paletteBootScript } from "@/lib/palettes";
import { founderNodes, graph, organizationNode, websiteNode } from "@/lib/schema";
import { SITE_URL, brand } from "@/lib/site";
import "./globals.css";

/** Change this one value to try a heading font. Body stays Inter. */
export type HeadingFont =
  | "forum"
  | "playfair"
  | "cormorant"
  | "libre"
  | "source"
  | "dm"
  | "fraunces"
  | "instrument"
  | "satoshi";

const HEADING_FONT: HeadingFont = "source";

const inter = Inter({ subsets: ["latin"], weight: ["400", "500", "600", "700"], display: "swap", variable: "--font-inter" });
const forum = Forum({ subsets: ["latin"], weight: "400", display: "swap", variable: "--font-forum" });
const playfair = Playfair_Display({ subsets: ["latin"], weight: ["400", "700"], display: "swap", variable: "--font-playfair" });
const cormorant = Cormorant_Garamond({ subsets: ["latin"], weight: ["400", "600", "700"], display: "swap", variable: "--font-cormorant" });
const libre = Libre_Baskerville({ subsets: ["latin"], weight: ["400", "700"], display: "swap", variable: "--font-libre" });
const source = Source_Serif_4({ subsets: ["latin"], weight: ["400", "600", "700"], display: "swap", variable: "--font-source" });
const dm = DM_Serif_Display({ subsets: ["latin"], weight: "400", display: "swap", variable: "--font-dm" });
const fraunces = Fraunces({ subsets: ["latin"], weight: ["400", "700"], display: "swap", variable: "--font-fraunces" });
const instrument = Instrument_Serif({ subsets: ["latin"], weight: "400", display: "swap", variable: "--font-instrument" });

const headingVars = [
  forum.variable,
  playfair.variable,
  cormorant.variable,
  libre.variable,
  source.variable,
  dm.variable,
  fraunces.variable,
  instrument.variable,
].join(" ");

export const viewport: Viewport = { width: "device-width", initialScale: 1 };

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "ARKCA Corporate | EPR, Licences, Business Setup and Customs Compliance in India",
  description: brand.tagline,
  applicationName: brand.name,
  authors: [{ name: brand.name, url: SITE_URL }],
  creator: brand.name,
  publisher: brand.name,
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  openGraph: {
    type: "website",
    siteName: brand.name,
    locale: "en_IN",
    url: SITE_URL,
    title: "ARKCA Corporate | EPR, Licences, Business Setup and Customs Compliance in India",
    description: brand.tagline,
    images: [{ url: brand.logo, alt: `${brand.name} logo` }],
  },
  twitter: {
    card: "summary",
    title: brand.name,
    description: brand.tagline,
    images: [brand.logo],
  },
  // Machine-readable pointers for AI crawlers and agents.
  other: { "llms-txt": `${SITE_URL}/llms.txt` },
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${headingVars}`}
      data-heading={HEADING_FONT}
      data-palette={DEFAULT_PALETTE}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: paletteBootScript }} />
        <link
          href="https://api.fontshare.com/v2/css?f[]=satoshi@400,500,700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans antialiased">
        <PublicOnly>
          <GtmNoScript />
          <GtmHead />
          <AnalyticsEvents />
        </PublicOnly>
        <JsonLd id="schema-site" data={graph([organizationNode(), websiteNode(), ...founderNodes()])} />
        <PublicOnly>
          <SiteHeader />
        </PublicOnly>
        {children}
        <PublicOnly>
          <SiteFooter />
        </PublicOnly>
      </body>
    </html>
  );
}

