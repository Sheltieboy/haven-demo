import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { Toaster } from "@/components/ui/sonner";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Haven — Your private life, finally organised",
    template: "%s | Haven",
  },
  description:
    "Haven brings properties, staff, documents, travel, assets and family operations into one calm, secure command centre.",
  keywords: ["private client", "family office", "wealth management", "estate management", "private assistant"],
  authors: [{ name: "Haven" }],
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Haven",
  },
  openGraph: {
    type: "website",
    title: "Haven — Your private life, finally organised",
    description:
      "A calm, secure command centre for properties, staff, documents, travel and family operations.",
    siteName: "Haven",
  },
};

export const viewport: Viewport = {
  themeColor: "#1E3A7E",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable} h-full`}>
      <head>
        <link rel="apple-touch-icon" sizes="180x180" href="/icons/apple-touch-icon.png" />
        <meta name="mobile-web-app-capable" content="yes" />
      </head>
      <body className="min-h-full antialiased">
        {children}
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: "#FAF8F3",
              border: "1px solid #E4DFD4",
              color: "#27272E",
              fontFamily: "var(--font-inter)",
            },
          }}
        />
      </body>
    </html>
  );
}
