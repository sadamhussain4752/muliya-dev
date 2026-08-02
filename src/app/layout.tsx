import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "./globals.css";

import { AppShell } from "@/app/components/AppShell";
import { Toaster } from "@/app/components/ui/sonner";
import { ParallaxWrapper } from "@/app/components/ParallaxWrapper";
import { CartProvider } from "@/app/context/CartContext";
import { AuthProvider } from "@/app/context/AuthContext";

export const metadata: Metadata = {
  metadataBase: new URL("https://muliyagoldanddiamonds.com"),
  title: {
    default: "Muliya Gold & Diamonds",
    template: "%s",
  },
  description:
    "Explore gold, diamond, bridal, and silver jewellery collections from Muliya Gold & Diamonds.",
  keywords: [
    "Muliya Gold & Diamonds",
    "Gold Jewellery Bangalore",
    "Diamond Jewellery Bangalore",
    "Jewellery Showroom Bangalore",
  ],
  applicationName: "Muliya Gold & Diamonds",
  authors: [
    {
      name: "Muliya Gold & Diamonds",
      url: "https://muliyagoldanddiamonds.com",
    },
  ],
  creator: "Muliya Gold & Diamonds",
  publisher: "Muliya Gold & Diamonds",
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    siteName: "Muliya Gold & Diamonds",
    type: "website",
  },
  other: {
    author: "Muliya Gold & Diamonds",
    publisher: "Muliya Gold & Diamonds",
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
    <html lang="en">
      <body>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-D269H3Y61J"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-D269H3Y61J');
          `}
        </Script>
        <AuthProvider>
          <CartProvider>
            <ParallaxWrapper>
              <AppShell>{children}</AppShell>
              <Toaster position="top-right" />
            </ParallaxWrapper>
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
