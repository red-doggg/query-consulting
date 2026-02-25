import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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
  title: "The Query | Analytics Consulting",
  description: "Expert analytics consulting. We build executive dashboards, customer analytics, and the infrastructure to make your business actually data-driven.",
  keywords: ["analytics consulting", "data analytics", "executive dashboards", "business intelligence", "data engineering"],
  icons: {
    icon: "/logo-icon.png",
    apple: "/logo-icon.png",
  },
  openGraph: {
    title: "The Query | Analytics Consulting",
    description: "Expert analytics consulting. Executive dashboards, customer analytics, and data infrastructure.",
    siteName: "The Query",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
