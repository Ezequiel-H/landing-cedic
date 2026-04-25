import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { SiteHeader } from "@/components/site-header";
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
  title: "CEDIC | Centro de Investigación Clínica",
  description:
    "Centro médico con atención integral, especialidades y enfoque en investigación clínica.",
  icons: {
    icon: "/cedic-logo-favicon.jpg",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body
        className="min-h-full bg-white text-neutral-900"
        suppressHydrationWarning
      >
        <SiteHeader />
        <main className="w-full flex-1 px-0 py-0">
          {children}
        </main>
      </body>
    </html>
  );
}
