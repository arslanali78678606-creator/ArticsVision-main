import "./globals.css";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "OutRankVision | Premium SEO & Guest Posting Agency",
  description:
    "OutRankVision provides high-authority guest posting and white-hat backlink services to boost rankings and organic traffic.",
  keywords: "SEO, guest posting, backlinks, link building, niche edits, OutRankVision",

  icons: {
    icon: "/favicon.ico",
  },

  openGraph: {
    title: "OutRankVision | Premium SEO & Guest Posting Agency",
    description: "Scale your rankings with high-authority backlinks and white-hat SEO strategies.",
    type: "website",
  },
};



export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="bg-[var(--bg-primary)] text-[var(--text-primary)] antialiased">
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}