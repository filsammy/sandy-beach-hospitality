import type { Metadata } from "next";
import localFont from "next/font/local";
import { Roboto, Roboto_Slab } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { ScrollToTop } from "@/components/ui/ScrollToTop";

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
  title: "Experience state-of-the art facilities and world class personalized service at Sandy Beach Hospitality",
  description: "We're your go-to-hospitality crew based right here in the Philippines. Each of our concepts are unique.",
  viewport: "width=device-width, initial-scale=1, maximum-scale=5",
  robots: "index, follow",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />
      </head>
      <body
        className={`${robaTwo.variable} ${roboto.variable} ${robotoSlab.variable} antialiased min-h-screen flex flex-col font-roboto`}
      >
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <ScrollToTop />
      </body>
    </html>
  );
}