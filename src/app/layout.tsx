import type { Metadata, Viewport } from "next";
import { Bebas_Neue, Inter } from "next/font/google";
import { SmoothScrollProvider } from "@/components/home/smooth-scroll-provider";
import { LoaderGate } from "@/components/home/loader-gate";
import { PerformanceProvider } from "@/components/providers/performance-provider";
import { SiteJsonLd } from "@/components/seo/json-ld";
import { SiteAnalytics } from "@/components/seo/site-analytics";
import { rootMetadata } from "@/lib/seo";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const bebasNeue = Bebas_Neue({
  variable: "--font-display",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#0a0a0a",
  colorScheme: "dark",
};

export const metadata: Metadata = rootMetadata;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${bebasNeue.variable}`}>
      <body className="relative min-h-screen touch-manipulation bg-[#0a0a0a] font-sans text-zinc-100 antialiased">
        <SiteJsonLd />
        <SiteAnalytics />
        <PerformanceProvider>
          <SmoothScrollProvider>
            <LoaderGate>{children}</LoaderGate>
          </SmoothScrollProvider>
        </PerformanceProvider>
      </body>
    </html>
  );
}
