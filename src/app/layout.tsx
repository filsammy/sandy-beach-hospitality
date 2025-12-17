import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Roboto, Roboto_Slab } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { ScrollToTop } from "@/components/ui/ScrollToTop";
import { AiChatWindow } from "@/components/ai-chat-window";

const robaTwo = localFont({
  src: [
    {
      path: "../../public/fonts/RocaTwo-Bold.woff",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-roca",
});

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-roboto",
});

const robotoSlab = Roboto_Slab({
  subsets: ["latin"],
  variable: "--font-roboto-slab",
});

export const metadata: Metadata = {
  title: "Sandy Beach Hospitality | Luxury Resorts & Personalized Service",
  icons: {
    icon: [
      { url: '/images/logo-icon.png' },
      new URL('/images/logo-icon.png', 'https://sandybeachhospitality.com'),
    ],
    shortcut: ['/images/logo-icon.png'],
    apple: [
      { url: '/images/logo-icon.png' },
      { url: '/images/logo-icon.png', sizes: '180x180', type: 'image/png' },
    ],
    other: [
      {
        rel: 'apple-touch-icon-precomposed',
        url: '/images/logo-icon.png',
      },
    ],
  },
  description:
    "Experience state-of-the-art facilities and world-class personalized service at Sandy Beach Hospitality. We're your go-to hospitality crew based right here in the Philippines. Each of our concepts are unique.",
  keywords: [
    "Sandy Beach Hospitality",
    "Luxury Resorts Philippines",
    "Philippines Hospitality",
    "Beach Resorts Philippines",
    "Personalized Service",
    "Luxury Travel Asia",
    "Island Resorts Philippines",
    "Boutique Hotels Philippines",
  ],
  authors: [{ name: "Sandy Beach Hospitality" }],
  creator: "Sandy Beach Hospitality",
  publisher: "Sandy Beach Hospitality",
  metadataBase: new URL("https://sandybeachhospitality.com"),
  alternates: {
    canonical: "https://sandybeachhospitality.com",
  },
  robots: "index, follow",
  openGraph: {
    title: "Sandy Beach Hospitality | Luxury Resorts & Personalized Service",
    description:
      "Experience state-of-the-art facilities and world-class personalized service at Sandy Beach Hospitality. We're your go-to hospitality crew based right here in the Philippines. Each of our concepts are unique.",
    url: "https://sandybeachhospitality.com",
    siteName: "Sandy Beach Hospitality",
    images: [
      {
        url: "https://sandybeachhospitality.com/images/sandy-beach-hospitality-bg.png",
        width: 1200,
        height: 630,
        alt: "Sandy Beach Hospitality - Luxury Resorts in the Philippines",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    site: "@sbhosp",
    creator: "@sbhosp",
    title: "Sandy Beach Hospitality | Luxury Resorts & Personalized Service",
    description:
      "Experience state-of-the-art facilities and world-class personalized service at Sandy Beach Hospitality. We're your go-to hospitality crew based right here in the Philippines. Each of our concepts are unique.",
    images: [
      "https://sandybeachhospitality.com/images/sandy-beach-hospitality-bg.png",
    ],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <body
        className={`${robaTwo.variable} ${roboto.variable} ${robotoSlab.variable} antialiased min-h-screen flex flex-col font-roboto`}
      >
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <ScrollToTop />
        <AiChatWindow />
      </body>
    </html>
  );
}
