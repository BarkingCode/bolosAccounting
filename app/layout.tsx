import type { Metadata } from "next";
import { Playfair_Display, Outfit } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
  weight: ["400", "600", "700", "800"],
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Bolos Accounting | Toronto Accounting & Bookkeeping Services",
  description:
    "Bolos Accounting has been providing expert bookkeeping and tax services to small and medium-sized businesses in Ontario and Alberta since 2007. Located in Toronto.",
  keywords: [
    "Toronto accounting",
    "bookkeeping Toronto",
    "tax returns Ontario",
    "T1 T2 tax",
    "WSIB",
    "GST payroll",
    "small business accounting",
  ],
  openGraph: {
    title: "Bolos Accounting | Toronto Accounting & Bookkeeping Services",
    description:
      "Expert bookkeeping and tax services for small and medium-sized businesses in Ontario and Alberta since 2007.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${outfit.variable}`}
    >
      <body className="antialiased">{children}</body>
    </html>
  );
}
