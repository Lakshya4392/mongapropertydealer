import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "MongoProperty - Find Your Dream Property",
    template: "%s | MongoProperty",
  },
  description: "MongoProperty - Your trusted real estate partner. Find premium properties for sale and rent in prime locations.",
  keywords: ["real estate", "property", "houses", "apartments", "villas", "commercial property", "property dealer"],
  authors: [{ name: "MongoProperty Team" }],
  creator: "MongoProperty",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://mongopropertydealer.com",
    title: "MongoProperty - Find Your Dream Property",
    description: "Your trusted real estate partner. Find premium properties for sale and rent in prime locations.",
    siteName: "MongoProperty",
  },
  twitter: {
    card: "summary_large_image",
    title: "MongoProperty - Find Your Dream Property",
    description: "Your trusted real estate partner. Find premium properties for sale and rent in prime locations.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${playfairDisplay.variable} font-sans antialiased`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
