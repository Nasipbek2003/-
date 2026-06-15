import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "cyrillic"],
});

const title = "Цех — система управления швейным производством в Telegram";
const description =
  "Учёт материалов, фурнитуры, моделей, заказов, склада и продаж прямо в Telegram. Автоматический расчёт себестоимости, аналитика в реальном времени и AI-помощник для директора цеха.";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://tsekh-site.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: "%s — Цех",
  },
  description,
  keywords: [
    "учёт швейного производства",
    "CRM для швейного цеха",
    "управление швейным производством",
    "Telegram бот для цеха",
    "автоматизация швейного цеха",
    "учёт материалов и фурнитуры",
    "складской учёт швейного производства",
    "себестоимость швейного изделия",
    "аналитика производства одежды",
    "программа для швейной фабрики",
  ],
  authors: [{ name: "CoDev", url: "https://codev-three.vercel.app/" }],
  creator: "CoDev",
  applicationName: "Цех",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  openGraph: {
    title,
    description,
    type: "website",
    locale: "ru_RU",
    siteName: "Цех",
    url: siteUrl,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Цех",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Telegram",
  description,
  url: siteUrl,
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "KGS",
    description: "Без затрат на установку и оборудование",
  },
  provider: {
    "@type": "Organization",
    name: "CoDev",
    url: "https://codev-three.vercel.app/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className={`${inter.variable} h-full antialiased`} suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
