import { Assistant, Poppins } from "next/font/google";
import "./globals.css";

const assistant = Assistant({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-heading",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL("https://nova-textile.vercel.app"),
  title: {
    default: "Nova Textile | Pakistani Unstitched Menswear, Watches & Fragrances",
    template: "%s | Nova Textile",
  },
  description:
    "Shop premium Pakistani unstitched menswear fabrics (Linen, Cotton, Karandi, Khaddar, Wash & Wear), luxury watches, fragrances, and cufflinks. Free delivery across Pakistan on orders above Rs. 5,000.",
  keywords: [
    "Nova Textile",
    "Pakistani unstitched menswear",
    "unstitched fabrics Pakistan",
    "men shalwar kameez fabric",
    "linen suit Pakistan",
    "winter karandi khaddar",
    "mens watches Pakistan",
    "oud fragrances Pakistan",
    "cufflinks Pakistan",
  ],
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_PK",
    url: "https://nova-textile.vercel.app",
    siteName: "Nova Textile",
    title: "Nova Textile | Pakistani Unstitched Menswear, Watches & Fragrances",
    description:
      "Discover unstitched fabrics by the metre or full thaan, watches, fragrances, and cufflinks with nationwide delivery in Pakistan.",
    images: [
      {
        url: "/asset2.webp",
        width: 1200,
        height: 630,
        alt: "Nova Textile Unstitched Menswear Collection",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nova Textile | Pakistani Unstitched Menswear",
    description:
      "Premium Pakistani unstitched fabrics, watches, fragrances, and cufflinks.",
    images: ["/asset2.webp"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ClothingStore",
  name: "Nova Textile",
  url: "https://nova-textile.vercel.app",
  telephone: "+92-310-8289013",
  priceRange: "PKR",
  address: {
    "@type": "PostalAddress",
    addressCountry: "PK",
  },
  sameAs: ["https://wa.me/923108289013"],
};

export default function Layout({ children }) {
  return (
    <html lang="en" className={`${assistant.variable} ${poppins.variable}`}>
      <body className={`${assistant.className} ${assistant.variable} ${poppins.variable}`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
