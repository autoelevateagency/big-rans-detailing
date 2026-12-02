import type { Metadata } from "next";
import { DM_Sans, Manrope } from "next/font/google";
import { LocaleProvider } from "@/context/locale-context";
import { DEFAULT_LOCALE, getDictionary } from "@/data/dictionary";
import { SITE } from "@/data/site";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

const dictionary = getDictionary(DEFAULT_LOCALE);

export const metadata: Metadata = {
  title: dictionary.meta.title,
  description: dictionary.meta.description,
};

export default function RootLayout({
  children,
}: LayoutProps<"/">): React.ReactElement {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": SITE.schemaType,
    name: dictionary.brand.name,
    description: dictionary.meta.description,
    areaServed: SITE.areaServed,
    sameAs: [SITE.instagramUrl],
  };

  return (
    <html
      lang="en-GB"
      className={`${dmSans.variable} ${manrope.variable} h-full antialiased`}
    >
      <body className="min-h-full">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <LocaleProvider initialLocale={DEFAULT_LOCALE}>{children}</LocaleProvider>
      </body>
    </html>
  );
}
