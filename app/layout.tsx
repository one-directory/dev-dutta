import { Analytics } from "@vercel/analytics/next"
import type { Metadata, Viewport } from "next"
import { Young_Serif, Hanken_Grotesk, Noto_Sans_Kannada } from "next/font/google"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { site } from "@/lib/site"
import "./globals.css"

const display = Young_Serif({ subsets: ["latin"], weight: "400", variable: "--font-display", display: "swap" })
const body = Hanken_Grotesk({ subsets: ["latin"], variable: "--font-body", display: "swap" })
const kannada = Noto_Sans_Kannada({ subsets: ["kannada"], weight: ["400", "500"], variable: "--font-kn", display: "swap" })

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Devadatta — Oils, Ayurvedic Remedies & Pooja Essentials, Sullia",
    template: "%s · Devadatta, Sullia",
  },
  description:
    "Devadatta Oil & Flour Mill, Shastri Circle, Sullia. Gingelly, coconut and black cumin oil, herbal powders, honey, spices, flours, camphor, dhoopa and Ayurvedic thailas.",
  openGraph: {
    title: "Devadatta — Faith & Fact",
    description: "Oils, flours, Ayurvedic remedies and pooja essentials from Shastri Circle, Sullia.",
    type: "website",
    locale: "en_IN",
    images: ["/products/black-cumin-oil.webp"],
  },
  icons: { icon: "/brand/favicon.png", apple: "/apple-icon.png" },
}

export const viewport: Viewport = {
  colorScheme: "light",
  themeColor: "#FDE03E",
  width: "device-width",
  initialScale: 1,
}

const localBusiness = {
  "@context": "https://schema.org",
  "@type": "Store",
  name: site.legalName,
  slogan: site.tagline,
  image: `${site.url}/brand/og-square.png`,
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    addressLocality: site.address.town,
    addressRegion: site.address.state,
    postalCode: site.address.pin.replace(" ", ""),
    addressCountry: "IN",
  },
  telephone: site.phones.map((p) => p.tel),
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${kannada.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusiness) }} />
        <a className="skip" href="#main">Skip to content</a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
        {process.env.NODE_ENV === "production" && <Analytics />}
      </body>
    </html>
  )
}
