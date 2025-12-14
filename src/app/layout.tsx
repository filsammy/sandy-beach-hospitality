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
  description: "We’re your go-to-hospitality crew based right here in the Philippines. Each of our concepts are unique.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${robaTwo.variable} ${roboto.variable} ${robotoSlab.variable} antialiased min-h-screen flex flex-col font-sans`}
      >
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <ScrollToTop />
      </body>
    </html>
  );
}