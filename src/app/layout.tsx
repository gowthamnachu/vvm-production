import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import localFont from "next/font/local";
import { SchoolStructuredData } from "@/components/StructuredData";
import "./globals.css";

const BASE_URL = "https://vagdevidyamandir.com";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const epilogue = localFont({
  src: [
    {
      path: "../fonts/Epilogue-Variable.ttf",
      style: "normal",
    },
    {
      path: "../fonts/Epilogue-VariableItalic.ttf",
      style: "italic",
    },
  ],
  variable: "--font-epilogue",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#3e4e3b",
};

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),

  title: {
    default: "Vagdevi Vidya Mandir | School in Visakhapatnam",
    template: "%s | Vagdevi Vidya Mandir",
  },

  description:
    "AP Government-recognized school in Anandapuram, Visakhapatnam, offering Pre-Primary to Class 10 education with skating, karate, boxing, dance, sports, and yoga.",

  authors: [{ name: "Vagdevi Vidya Mandir" }],
  creator: "Vagdevi Vidya Mandir",
  publisher: "Vagdevi Vidya Mandir",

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

  openGraph: {
    type: "website",
    locale: "en_IN",
    url: BASE_URL,
    siteName: "Vagdevi Vidya Mandir",
    title: "Vagdevi Vidya Mandir | School in Visakhapatnam",
    description:
      "AP Government-recognized school in Anandapuram, Visakhapatnam, offering Pre-Primary to Class 10 education with skating, karate, boxing, dance, sports, and yoga.",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Vagdevi Vidya Mandir school in Anandapuram, Visakhapatnam",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Vagdevi Vidya Mandir | School in Visakhapatnam",
    description:
      "AP Government-recognized school in Anandapuram, Visakhapatnam, offering Pre-Primary to Class 10 education with skating, karate, boxing, dance, sports, and yoga.",
    images: ["/opengraph-image"],
    creator: "@vagdevividya",
  },

  alternates: {
    canonical: "/",
  },

  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon.png", type: "image/png" },
    ],
    apple: "/favicon.png",
  },

  category: "Education",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth" dir="ltr">
      <head>
        <SchoolStructuredData />
        <link rel="preconnect" href="https://www.google.com" />
        <link rel="preconnect" href="https://maps.googleapis.com" />
      </head>
      <body
        className={`${inter.variable} ${epilogue.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
