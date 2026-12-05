import type { Metadata, Viewport } from "next";
import "./globals.css";
import localFont from "next/font/local";
import { siteConfig } from "@/data/site";
import Navbar from "@/components/layout/Navbar";
import NavMenuBehavior from "@/components/layout/NavMenuBehavior";
import Footer from "@/components/layout/Footer";
import BackToTop from "@/components/layout/BackToTop";

const display = localFont({
  src: "./fonts/Hawkes-MediumNarrow.ttf",
  variable: "--font-display",
  weight: "500",
  display: "swap",
});

const accent = localFont({
  src: "./fonts/HaydonBrush_PERSONAL_USE.ttf",
  variable: "--font-accent",
  weight: "400",
  display: "swap",
});

const hawkes = localFont({
  src: "./fonts/Hawkes-MediumNarrow.ttf",
  weight: "500",
  style: "normal",
  variable: "--font-hawkes",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#6a0c0d",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  keywords: [
    "berita Indonesia",
    "portal berita",
    "headline terbaru",
    "nasional",
    "daerah",
    "politik",
    "ekonomi",
    "olahraga",
    "teknologi",
    "hiburan",
    "kabar terkini",
  ],
  category: "news",
  title: {
    default: `${siteConfig.name} – ${siteConfig.tagline}`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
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
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: `${siteConfig.name} – ${siteConfig.tagline}`,
    description: siteConfig.description,
    images: [
      {
        url: "/images/icon-sn.webp",
        width: 2040,
        height: 770,
        alt: siteConfig.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} – ${siteConfig.tagline}`,
    description: siteConfig.description,
    images: ["/images/icon-sn.webp"],
  },
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: "/images/icon-sn.webp",
    shortcut: "/images/icon-sn.webp",
    apple: "/images/icon-sn.webp",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="id"
      data-scroll-behavior="smooth"
      className={`${display.variable} ${accent.variable}`}
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Organization",
                  name: siteConfig.name,
                  alternateName: [
                    "Senapati Nusantara",
                    "Senapatinusantara",
                    "SN",
                    siteConfig.fullName,
                  ],
                  legalName: siteConfig.fullName,
                  url: siteConfig.url,
                  logo: `${siteConfig.url}/images/logo-sn.webp`,
                  sameAs: [
                    "https://www.youtube.com/@senapatinusantara8328",
                    "https://www.facebook.com/senapatinusantara",
                    "https://www.instagram.com/senapatinusantara",
                  ],
                  email: siteConfig.email,
                  address: {
                    "@type": "PostalAddress",
                    streetAddress:
                      "Jl. Ring-Road Selatan No. 69, Sokowaten, Tamanan",
                    addressLocality: "Banguntapan, Bantul",
                    addressRegion: "D.I. Yogyakarta",
                    postalCode: "55191",
                    addressCountry: "ID",
                  },
                },
                {
                  "@type": "WebSite",
                  name: siteConfig.name,
                  url: siteConfig.url,
                  inLanguage: "id-ID",
                },
              ],
            }),
          }}
        />
        <a className="skip-link" href="#konten">
          Lewati ke konten
        </a>
        <Navbar />
        <main id="konten">{children}</main>
        <Footer />
        <NavMenuBehavior />
        <BackToTop />
      </body>
    </html>
  );
}
