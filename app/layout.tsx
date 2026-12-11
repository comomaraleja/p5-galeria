import type { Metadata } from "next";
import { Geist, Geist_Mono, Luckiest_Guy, Sulphur_Point } from "next/font/google";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
const sulphurPoint = Sulphur_Point({ variable: "--font-sulphur-point", subsets: ["latin"], weight: ["400", "700"] });
const luckiestGuy = Luckiest_Guy({ variable: "--font-luckiest-guy", subsets: ["latin"], weight: "400" });

export const metadata: Metadata = {
  title: { default: "Ensayos p5.js", template: "%s - Ensayos p5.js" },
  description: "Ejercicios de código creativo hechos con p5.js.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${luckiestGuy.variable} ${sulphurPoint.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
