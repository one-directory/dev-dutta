import { Analytics } from "@vercel/analytics/next"
import type { Metadata, Viewport } from "next"
import { Anek_Kannada, Anek_Latin, Tiro_Kannada } from "next/font/google"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { ActionBar } from "@/components/action-bar"
import { RevealRoot } from "@/components/reveal"
import { site } from "@/lib/site"
import "./globals.css"

/* Tiro (Tiro Typeworks) and Anek (Ek Type) are both drawn with Indian scripts in mind, so Latin and Kannada sit together. */
const display = Tiro_Kannada({ subsets: ["latin", "kannada"], weight: "400", style: ["normal", "italic"], variable: "--font-display", display: "swap" })
const body = Anek_Latin({ subsets: ["latin"], axes: ["wdth"], variable: "--font-body", display: "swap" })
const kannada = Anek_Kannada({ subsets: ["kannada"], axes: ["wdth"], variable: "--font-kn", display: "swap" })

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Devadatta · Ghani Oils, Pooja Essentials & Traditional Remedies, Sullia",
    template: "%s · Devadatta, Sullia",
  },
  description:
    "Devadatta Oil & Flour Mill, Shastri Circle, Sullia. Ghani-pressed coconut, gingelly and groundnut oil, turmeric, toor dal, jaggery, camphor, dhoopa, kumkum and traditional remedies. Enquire by phone or WhatsApp.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Devadatta · Faith & Fact",
    description: "Ghani oils, kitchen staples, pooja essentials and traditional remedies from Shastri Circle, Sullia.",
    type: "website",
    locale: "en_IN",
    siteName: "Devadatta",
    images: [{ url: "/products/og/home.jpg", width: 1200, height: 630 }],
  },
  icons: { icon: "/brand/favicon.png", apple: "/apple-icon.png" },
  formatDetection: { telephone: false },
}

export const viewport: Viewport = {
  colorScheme: "light",
  themeColor: "#173D2B",
  width: "device-width",
  initialScale: 1,
}

const store = {
  "@context": "https://schema.org",
  "@type": "Store",
  name: site.legalName,
  alternateName: site.name,
  slogan: site.tagline,
  url: site.url,
  image: `${site.url}/products/og/home.jpg`,
  logo: `${site.url}/brand/logo-mark.png`,
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    addressLocality: site.address.town,
    addressRegion: site.address.state,
    postalCode: site.address.pin.replace(" ", ""),
    addressCountry: "IN",
  },
  telephone: site.phones.map((p) => p.tel),
  hasMap: site.mapsLink,
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${kannada.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(store) }} />
        <a className="skip" href="#main">Skip to content</a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
        <ActionBar />
        <RevealRoot />
        {process.env.NODE_ENV === "production" && <Analytics />}
      </body>
    </html>
  )
}
