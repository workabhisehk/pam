import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Pamela Cytron | Connecting the Future of Finance",
    template: "%s | Pamela Cytron",
  },
  description:
    "Bridging the gap between Banks, Startups, and the visionaries who lead them. Global investor and strategic super-connector in Fintech and WealthTech.",
  keywords: [
    // Primary Identity
    "Pamela Cytron",
    "fintech investor",
    "wealthtech advisor",
    "technology entrepreneur",
    "award-winning entrepreneur",
    "global investor",
    "strategic super-connector",
    
    // Services
    "capital raise consulting",
    "fundraising consultant",
    "pitch development",
    "pitch coaching",
    "startup forensic accounting",
    "go-to-market strategy",
    "GTM strategy consultant",
    "advisory board development",
    "network connections",
    "strategic partnerships",
    "banking partnerships",
    "startup consulting",
    "venture consulting",
    
    // Industry Focus
    "fintech",
    "wealthtech",
    "financial technology",
    "wealth management technology",
    "data innovation",
    "structured data",
    "unstructured data",
    "financial data",
    "regtech",
    "insurtech",
    
    // Business Terms
    "venture capital",
    "startup advisor",
    "startup mentor",
    "strategic consulting",
    "business advisor",
    "entrepreneur advisor",
    "investor relations",
    "strategic investor",
    "angel investor",
    
    // Expertise Areas
    "banking technology",
    "financial services innovation",
    "startup funding",
    "seed funding",
    "series A funding",
    "startup scaling",
    "operational efficiency",
    "revenue growth",
    
    // Awards & Recognition
    "FinTech Power 50",
    "top women entrepreneurs",
    "leading women entrepreneurs",
    "award-winning entrepreneur",
    
    // Organizations
    "The Founders Arena",
    "Women's President Organization",
    "WPO",
    "Global Recovery Initiatives Foundation",
    
    // Location & Market
    "New York",
    "NYC",
    "New York City",
    "financial services New York",
    "fintech New York",
    
    // Additional Terms
    "empowering entrepreneurs",
    "startup empowerment",
    "financial innovation",
    "technology advisory",
    "startup strategy",
    "business strategy",
    "financial advisory",
    "investment strategy",
    "entrepreneurship",
    "founder support",
    "startup ecosystem",
    "venture ecosystem",
  ],
  authors: [{ name: "Pamela Cytron" }],
  openGraph: {
    title: "Pamela Cytron | Connecting the Future of Finance",
    description:
      "Award-winning technology entrepreneur, advisor, and investor. 30+ years of experience in FinTech and WealthTech. Capital raise consulting, pitch coaching, and strategic partnerships.",
    type: "website",
    locale: "en_US",
    url: "https://pamelacytron.com",
    siteName: "Pamela Cytron",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pamela Cytron | Connecting the Future of Finance",
    description:
      "Award-winning technology entrepreneur, advisor, and investor. FinTech Power 50. Strategic super-connector in FinTech and WealthTech.",
    creator: "@pamelacytron",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    // Add verification codes when available
    // google: "your-google-verification-code",
    // yandex: "your-yandex-verification-code",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${playfair.variable} ${inter.variable}`}>{children}</body>
    </html>
  );
}
