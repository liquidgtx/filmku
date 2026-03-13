import type { Metadata } from "next";
import { Quicksand, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const fontSans = Quicksand({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
  preload: true,
});

const fontMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
  preload: false,
});

const SITE_NAME = "Dramix";
const SITE_DESC =
  "Portal streaming short drama terlengkap — koleksi mini-series trending dan populer.";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://dramix.tv"),
  title: {
    default: `${SITE_NAME} — Short Drama Streaming`,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESC,
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    title: `${SITE_NAME} — Short Drama Streaming`,
    description: SITE_DESC,
    locale: "id_ID",
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} — Short Drama Streaming`,
    description: SITE_DESC,
  },
  robots: {
    index: true,
    follow: true,
  },
};

import { ThemeProvider } from "@/components/theme-provider";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://api-short.stor.co.id" />
        <link rel="preconnect" href="https://cdn-short.stor.co.id" />
        <link rel="dns-prefetch" href="https://api-short.stor.co.id" />
        <link rel="dns-prefetch" href="https://cdn-short.stor.co.id" />
      </head>
      <body
        className={`${fontSans.variable} ${fontMono.variable} font-sans antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <div className="relative flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
