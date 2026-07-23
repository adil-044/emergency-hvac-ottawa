import type { Metadata } from "next";
import { Barlow_Condensed, Karla } from "next/font/google";
import "./globals.css";

const barlow = Barlow_Condensed({
  variable: "--font-barlow",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const karla = Karla({
  variable: "--font-karla",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Emergency HVAC Ottawa | Jake — Licensed AC & Furnace",
  description:
    "Affordable AC services in Ottawa. Fully licensed & insured. 18 years experience. Price-beat guarantee, $99 AC clean & check, free west-end diagnostics. Call or text 613-818-4496.",
  openGraph: {
    title: "Emergency HVAC Ottawa | Honest AC & Furnace Service",
    description:
      "Jake — owner/lead technician. 18 years in Ottawa. Price-beat guarantee. Call 613-818-4496.",
    url: "https://www.emergencyhvacottawa.com",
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
      <body className={`${barlow.variable} ${karla.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
