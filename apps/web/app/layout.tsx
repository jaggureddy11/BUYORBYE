import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Providers } from "@/providers";
import { cn } from "@/lib/utils/cn";
import { Shell } from "@/components/layout/shell";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-sans",
  weight: "100 900",
  display: "swap",
});

const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-mono",
  weight: "100 900",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "BuyOrBYE",
    template: "%s | BuyOrBYE",
  },
  description:
    "BuyOrBYE empowers smart shoppers to compare affiliate offers, explore authentic reviews, and decide what’s worth buying.",
  metadataBase: new URL("https://buyorbye.app"),
  keywords: [
    "BuyOrBYE",
    "product reviews",
    "affiliate marketplace",
    "price comparison",
  ],
  openGraph: {
    title: "BuyOrBYE",
    description:
      "Shop smarter with curated reviews, price comparisons, and verified community insights.",
    url: "https://buyorbye.app",
    siteName: "BuyOrBYE",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "BuyOrBYE",
    description:
      "Multi-affiliate product reviews and price comparisons for modern shoppers.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={cn(geistSans.variable, geistMono.variable)} suppressHydrationWarning={true}>
      <body className="bg-background min-h-screen">
        <Providers>
          <Shell>{children}</Shell>
        </Providers>
      </body>
    </html>
  );
}
