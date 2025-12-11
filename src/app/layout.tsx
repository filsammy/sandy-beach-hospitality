import type { Metadata } from "next";
import { roboto, robotoSlab } from "@/lib/fonts";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AIConcierge from "@/components/AIConcierge";

export const metadata: Metadata = {
    title: "Sandy Beach Hospitality | Canvas, Strand, Spin",
    description: "Your go-to hospitality crew in the Philippines. Unique concepts across Puerto Princesa, Boracay, and El Nido.",
    keywords: ["Philippines hotels", "Boracay resort", "El Nido hostel", "Puerto Princesa hotel"],
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" className={`${roboto.variable} ${robotoSlab.variable}`}>
            <body className="font-sans antialiased relative">
                <Navbar />
                {children}
                <Footer />
                <AIConcierge />
            </body>
        </html>
    );
}
