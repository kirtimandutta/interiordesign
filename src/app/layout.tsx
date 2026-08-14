import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import CustomCursor from "@/components/CustomCursor";
import FloatingWatermark from "@/components/FloatingWatermark";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "SPACEFY INTERIOR — Beyond Boundaries. Within Walls.",
  description:
    "Seamless luxury, from architectural form to intimate space. High-end global interior decoration and ultra-premium architectural design.",
  openGraph: {
    title: "SPACEFY INTERIOR",
    description: "Beyond Boundaries. Within Walls.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${inter.variable}`}>
      <body>
        <CustomCursor />
        <FloatingWatermark />
        {children}
      </body>
    </html>
  );
}
