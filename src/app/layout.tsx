import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";
import { release, REPO_URL } from "@/lib/release";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://cineraw.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "CineRaw — RAW camera for Android",
    template: "%s · CineRaw",
  },
  description:
    "CineRaw captures DNG RAW and JPEG side by side with full manual control over ISO, shutter, focus, white balance and zoom — a native C++ image core, live histogram, focus peaking and composition grids. Download the latest APK.",
  applicationName: "CineRaw",
  keywords: [
    "CineRaw",
    "RAW camera Android",
    "DNG camera app",
    "manual camera app",
    "Camera2 RAW",
    "focus peaking Android",
    "APK download",
  ],
  authors: [{ name: "CineRaw" }],
  category: "technology",
  openGraph: {
    type: "website",
    title: "CineRaw — RAW camera for Android",
    description:
      "DNG RAW + JPEG capture, full manual control, live histogram, focus peaking and composition grids. A native C++ image core on Camera2.",
    url: siteUrl,
    siteName: "CineRaw",
    images: [{ url: "/og-image.png", width: 1024, height: 500, alt: "CineRaw" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "CineRaw — RAW camera for Android",
    description: "DNG RAW + JPEG capture with full manual control. Download the latest test build.",
    images: ["/og-image.png"],
  },
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
    shortcut: "/favicon.svg",
  },
  alternates: { canonical: siteUrl },
  other: {
    "release-source": REPO_URL,
    "release-version": release.version,
  },
};

export const viewport: Viewport = {
  themeColor: "#08090c",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <div className="backdrop" aria-hidden="true" />
        <div className="grain" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
