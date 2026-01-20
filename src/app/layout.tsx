import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ProfeParticular.pe - Encuentra el mejor profesor particular en Lima",
  description: "Marketplace de profesores particulares para padres en Perú. Busca profesores de matemáticas, inglés, física y más en San Borja, Miraflores, Surco. Perfiles verificados y reviews reales.",
  keywords: "profesor particular, clases particulares, matemáticas, inglés, Lima, San Borja, Miraflores, Surco, tutor, clases a domicilio",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
