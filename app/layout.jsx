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

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#15181c",
};

export const metadata = {
  metadataBase: new URL("https://nova-textile.vercel.app"),
  applicationName: "Nova Textile",
  category: "ecommerce",
  title: {
    default: "Nova Textile | Pakistani Unstitched Menswear, Watches & Fragrances",
    template: "%s | Nova Textile",
  },
  description:
    "Shop premium Pakistani unstitched menswear fabrics (Boski, Linen, Cotton, Karandi, Khaddar, Wash & Wear), luxury mens watches, oud fragrances, and cufflinks. Free Cash on Delivery across Pakistan on orders above Rs. 5,000.",
  keywords: [
    "Nova Textile",
    "Pakistani unstitched menswear",
    "unstitched fabrics Pakistan",
    "men shalwar kameez fabric online Pakistan",
    "premium boski fabric Pakistan",
    "linen suit Pakistan",
    "winter karandi khaddar fabric",
    "wash and wear fabric Pakistan",
    "mens watches Pakistan",
    "oud fragrances Pakistan",
    "cufflinks Pakistan",
    "cash on delivery menswear Pakistan",
  ],
  authors: [{ name: "Nova Textile", url: "https://nova-textile.vercel.app" }],
  creator: "Nova Textile",
  publisher: "Nova Textile",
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
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_PK",
    url: "https://nova-textile.vercel.app",
    siteName: "Nova Textile",
    title: "Nova Textile | Pakistani Unstitched Menswear, Watches & Fragrances",
    description:
      "Discover premium Pakistani unstitched fabrics by the metre or full thaan, luxury watches, oud fragrances, and cufflinks with free nationwide delivery above Rs. 5,000.",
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
    title: "Nova Textile | Pakistani Unstitched Menswear, Watches & Fragrances",
    description:
      "Premium Pakistani unstitched fabrics, watches, fragrances, and cufflinks with nationwide COD across Pakistan.",
    images: ["/asset2.webp"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ClothingStore",
      "@id": "https://nova-textile.vercel.app/#store",
      name: "Nova Textile",
      url: "https://nova-textile.vercel.app",
      logo: "https://nova-textile.vercel.app/icon.svg",
      image: "https://nova-textile.vercel.app/asset2.webp",
      description:
        "Pakistani unstitched menswear fabrics (Boski, Cotton, Linen, Karandi, Khaddar, Wash & Wear), luxury mens watches, oud fragrances, and cufflinks with nationwide Cash on Delivery across Pakistan.",
      telephone: "+92-310-8289013",
      email: "support@novatextile.pk",
      priceRange: "PKR 2,490 - PKR 15,000",
      currenciesAccepted: "PKR",
      paymentAccepted: "Cash on Delivery, JazzCash",
      openingHours: "Mo-Sa 10:00-17:00",
      address: {
        "@type": "PostalAddress",
        addressCountry: "PK",
      },
      areaServed: {
        "@type": "Country",
        name: "Pakistan",
      },
      sameAs: ["https://wa.me/923108289013"],
    },
    {
      "@type": "WebSite",
      "@id": "https://nova-textile.vercel.app/#website",
      url: "https://nova-textile.vercel.app",
      name: "Nova Textile",
      publisher: { "@id": "https://nova-textile.vercel.app/#store" },
      potentialAction: {
        "@type": "SearchAction",
        target: "https://nova-textile.vercel.app/#search",
        "query-input": "required name=search_term_string",
      },
    },
    {
      "@type": "FAQPage",
      "@id": "https://nova-textile.vercel.app/#faq",
      mainEntity: [
        {
          "@type": "Question",
          name: "How long does Nova Textile delivery take across Pakistan?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Standard nationwide delivery across Pakistan takes 3 to 7 working days after order acceptance. Orders above Rs. 5,000 qualify for free delivery.",
          },
        },
        {
          "@type": "Question",
          name: "Does Nova Textile offer Cash on Delivery (COD)?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, Cash on Delivery (COD) is available across all major cities and towns in Pakistan with zero hidden charges.",
          },
        },
        {
          "@type": "Question",
          name: "What is Nova Textile's Exchange and Return Policy?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Nova Textile offers an easy 7-day exchange and return policy on unused, uncut unstitched fabrics and sealed accessories.",
          },
        },
      ],
    },
  ],
};

export default function Layout({ children }) {
  return (
    <html lang="en" className={`${assistant.variable} ${poppins.variable}`}>
      <head>
        <link rel="preconnect" href="https://qywlcoijfzowksudtvcu.supabase.co" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://qywlcoijfzowksudtvcu.supabase.co" />
        <link rel="preload" as="image" href="/asset2.webp" fetchPriority="high" />
      </head>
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
