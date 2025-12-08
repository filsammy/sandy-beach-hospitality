import type { Metadata } from "next";
import { inter, playfairDisplay } from "@/lib/fonts";
import "./globals.css";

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
        <html lang="en" className={`${inter.variable} ${playfairDisplay.variable}`}>
            <body className="font-sans antialiased">{children}</body>
        </html>
    );
}
