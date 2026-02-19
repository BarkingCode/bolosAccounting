import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Bolos Accounting | Toronto Bookkeeping & Tax Services Since 2007",
  description:
    "Bolos Accounting provides expert bookkeeping, personal (T1) and corporate (T2) tax returns, WSIB, GST & payroll services for small and medium businesses in Ontario and Alberta since 2007. Located in Toronto.",
  keywords: [
    "Toronto accounting",
    "bookkeeping Toronto",
    "tax returns Ontario",
    "T1 personal tax return",
    "T2 corporate tax return",
    "WSIB registration",
    "GST filing",
    "payroll services",
    "small business accounting Canada",
    "accounting services Alberta",
    "bookkeeping Ontario",
    "Toronto bookkeeper",
    "Bolos Accounting",
    "accounting since 2007",
  ],
  metadataBase: new URL("https://bolosaccounting.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Bolos Accounting | Toronto Bookkeeping & Tax Services",
    description:
      "Expert bookkeeping and tax services for small and medium-sized businesses across Ontario and Alberta since 2007.",
    type: "website",
    locale: "en_CA",
    siteName: "Bolos Accounting",
    url: "https://bolosaccounting.com",
  },
  twitter: {
    card: "summary",
    title: "Bolos Accounting | Toronto Bookkeeping & Tax Services",
    description:
      "Expert bookkeeping and tax services since 2007. T1, T2, WSIB, GST & payroll for Ontario and Alberta businesses.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${cormorant.variable} ${dmSans.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
