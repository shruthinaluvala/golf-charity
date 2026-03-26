import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const outfit = Outfit({ subsets: ["latin"], weight: ["400", "500", "700"], variable: "--font-outfit" });

export const metadata: Metadata = {
  title: "Swing For Good | Golf Charity Platform",
  description: "A premium subscription platform matching your golf scores with charitable impact and monthly prize pools.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${inter.variable} ${outfit.variable} antialiased bg-zinc-950 text-zinc-50 min-h-screen flex flex-col font-sans`}
      >
        {children}
      </body>
    </html>
  );
}
