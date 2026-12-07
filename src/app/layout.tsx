import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { birthday } from "@/data/birthday";

const playfair = localFont({
  src: [
    { path: "./fonts/playfair-400.ttf", weight: "400", style: "normal" },
    { path: "./fonts/playfair-400-italic.ttf", weight: "400", style: "italic" },
    { path: "./fonts/playfair-500.ttf", weight: "500", style: "normal" },
    { path: "./fonts/playfair-600.ttf", weight: "600", style: "normal" },
    { path: "./fonts/playfair-700.ttf", weight: "700", style: "normal" },
  ],
  display: "swap",
  variable: "--font-playfair",
  fallback: ["Georgia", "Times New Roman", "serif"],
  preload: true,
});

const dmSans = localFont({
  src: [
    { path: "./fonts/dmsans-300.ttf", weight: "300", style: "normal" },
    { path: "./fonts/dmsans-400.ttf", weight: "400", style: "normal" },
    { path: "./fonts/dmsans-500.ttf", weight: "500", style: "normal" },
    { path: "./fonts/dmsans-700.ttf", weight: "700", style: "normal" },
  ],
  display: "swap",
  variable: "--font-dm-sans",
  fallback: ["system-ui", "Segoe UI", "sans-serif"],
  preload: true,
});

const sacramento = localFont({
  src: [{ path: "./fonts/sacramento-400.ttf", weight: "400", style: "normal" }],
  display: "swap",
  variable: "--font-sacramento",
  fallback: ["Segoe Script", "cursive"],
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(birthday.seo.url),
  title: birthday.seo.title,
  description: birthday.seo.description,
  applicationName: birthday.seo.title,
  authors: [{ name: birthday.nickname }],
  keywords: [
    "ulang tahun",
    "selamat ulang tahun",
    birthday.name,
    "surat cinta",
    "semesta kecil",
  ],
  openGraph: {
    title: birthday.seo.title,
    description: birthday.seo.description,
    url: birthday.seo.url,
    siteName: birthday.seo.title,
    images: [
      {
        url: "/og.jpg",
        width: 1200,
        height: 630,
        alt: birthday.seo.title,
      },
    ],
    locale: "id_ID",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: birthday.seo.title,
    description: birthday.seo.description,
    images: ["/og.jpg"],
  },
  icons: {
    icon: [
      { url: "/icon.png", type: "image/png", sizes: "512x512" },
      { url: "/icons/heart.svg", type: "image/svg+xml" },
    ],
    apple: [{ url: "/icon.png", sizes: "512x512" }],
  },
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#160D1C",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="id"
      className={`${playfair.variable} ${dmSans.variable} ${sacramento.variable}`}
    >
      <body className="bg-night text-cream antialiased">{children}</body>
    </html>
  );
}
