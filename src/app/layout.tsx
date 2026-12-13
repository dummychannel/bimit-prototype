import type { Metadata, Viewport } from "next";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import "@fontsource/plus-jakarta-sans/600.css";
import "@fontsource/plus-jakarta-sans/700.css";
import "@fontsource/plus-jakarta-sans/800.css";
import "@fontsource/playfair-display/600.css";
import "@fontsource/playfair-display/700.css";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";

const SITE_URL = "https://bimit.in";
const TITLE =
  "BIMIT | Bhubaneswar Institute of Management and Information Technology";
const DESCRIPTION =
  "AICTE Approved & BPUT Affiliated Management Institute in Bhubaneswar (Est. 1995, OJEE Code: BIM). 2-Year Full-Time MBA in Finance, Marketing, HR & Systems blending corporate readiness with timeless values.";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0f295c",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: TITLE,
    template: "%s | BIMIT Bhubaneswar",
  },
  description: DESCRIPTION,
  keywords: [
    "BIMIT",
    "bimit.in",
    "Bhubaneswar Institute of Management and Information Technology",
    "MBA Bhubaneswar",
    "BPUT MBA College",
    "OJEE MBA Code BIM",
    "AICTE Approved MBA Odisha",
    "Mancheswar MBA Institute",
  ],
  authors: [{ name: "BIMIT Bhubaneswar", url: SITE_URL }],
  creator: "Bhubaneswar Institute of Management and Information Technology",
  publisher: "BIMIT Bhubaneswar",
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      { url: "/icon.png", type: "image/png", sizes: "192x192" },
      { url: "/favicon.ico", sizes: "48x48" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
    shortcut: ["/favicon.ico"],
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: "BIMIT — Bhubaneswar Institute of Management & IT",
    title: TITLE,
    description: DESCRIPTION,
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "BIMIT Bhubaneswar — Est. 1995, AICTE Approved, BPUT Affiliated, OJEE Code: BIM",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/og-image.png"],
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
  category: "education",
};

const ORGANIZATION_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "CollegeOrUniversity",
  name: "Bhubaneswar Institute of Management and Information Technology",
  alternateName: "BIMIT",
  url: SITE_URL,
  logo: `${SITE_URL}/bimit-logo.png`,
  image: `${SITE_URL}/og-image.png`,
  description: DESCRIPTION,
  foundingDate: "1995",
  telephone: "+91-674-2582001",
  email: "admissions@bimit.in",
  address: {
    "@type": "PostalAddress",
    streetAddress:
      "Prasnagarbha, Plot No. S-3/68, 69 & 83, Sector-A, Zone-B, Mancheswar Industrial Estate",
    addressLocality: "Bhubaneswar",
    addressRegion: "Odisha",
    postalCode: "751010",
    addressCountry: "IN",
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Postgraduate Management Programs",
    itemListElement: [
      {
        "@type": "EducationalOccupationalProgram",
        name: "Master of Business Administration (MBA)",
        timeToComplete: "P2Y",
        educationalCredentialAwarded: "MBA (Affiliated to BPUT, Odisha)",
        occupationalCategory: [
          "Finance & Banking",
          "Marketing Management",
          "Human Resource Management",
          "Systems & Information Technology",
        ],
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased bg-slate-50 text-slate-900 selection:bg-amber-400/30 selection:text-slate-950">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(ORGANIZATION_JSON_LD),
          }}
        />
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
