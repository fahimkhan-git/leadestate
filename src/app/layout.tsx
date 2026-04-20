import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  title: "Lead Estate | Scale Your Business with Data-Driven Digital Marketing",
  description: "Specialized digital marketing for real estate. We help brands generate high-quality property leads, boost ROI, and dominate their market using Google Ads, Meta Ads, and AI-powered creatives.",
  keywords: ["Real Estate Marketing", "Google Ads for Builders", "Meta Ads for Brokers", "Lead Generation India", "AI Real Estate Creatives"],
  authors: [{ name: "Lead Estate" }],
  viewport: "width=device-width, initial-scale=1",
  robots: "index, follow",
};

import SmoothScroll from "@/components/SmoothScroll";
import Cursor from "@/components/Cursor";
import SkewWrapper from "@/components/advanced/SkewWrapper";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} ${poppins.variable} antialiased`}>
        <SmoothScroll>
          <Cursor />
          <SkewWrapper>
            {children}
          </SkewWrapper>
        </SmoothScroll>
      </body>
    </html>
  );
}
