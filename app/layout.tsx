import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "CineVault — Galería de Películas y Series",
  description:
    "Descubre, busca y explora películas y series con información detallada de la base de datos OMDb.",
  keywords: ["películas", "series", "cine", "OMDb", "galería"],
  openGraph: {
    title: "CineVault — Galería de Películas y Series",
    description: "Tu galería personal de cine y series.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={inter.variable}>
      <body className="bg-gray-950 text-gray-100 antialiased min-h-screen">
        {children}
      </body>
    </html>
  );
}
