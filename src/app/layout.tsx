import type { Metadata, Viewport } from "next";
import { DM_Sans, Playfair_Display } from "next/font/google";
import { Measure } from "@/components/measure";
import { SmoothScroll } from "@/components/smooth-scroll";
import "./globals.css";

const sans = DM_Sans({ subsets: ["latin"], variable: "--font-sans" });
const serif = Playfair_Display({ subsets: ["latin"], style: ["normal", "italic"], weight: "400", variable: "--font-serif" });

export const metadata: Metadata = {
  title: "La última dieta · Reto de 5 días con Juli Tejería",
  description: "Del 13 al 17 de enero, 100% online. Cinco días para romper el ciclo de empezar de cero cada año.",
  // Remove when the landing is approved and goes live.
  robots: { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#F7DCE6" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" data-scroll-behavior="smooth" className={`${sans.variable} ${serif.variable}`}>
      <body><Measure />{children}<SmoothScroll /></body>
    </html>
  );
}
