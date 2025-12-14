import type { Metadata } from "next";
import { roboto, robotoSlab } from "@/lib/fonts";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AIConcierge from "@/components/AIConcierge";

export const metadata: Metadata = {
    title: "Sandy Beach Hospitality | Experience state-of-the-art facilities",
    description: "Experience state-of-the-art facilities and world-class personalized service. Your go-to hospitality crew in the Philippines.",
    keywords: ["Philippines hotels", "Boracay resort", "El Nido hostel", "Puerto Princesa hotel", "Sandy Beach Hospitality"],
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
