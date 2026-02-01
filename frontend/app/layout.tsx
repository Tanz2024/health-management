import "./globals.css";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Inter, Source_Sans_3 } from "next/font/google";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const sourceSans = Source_Sans_3({ subsets: ["latin"], variable: "--font-source-sans" });

export const metadata: Metadata = {
  title: "AmrMa | Find the right specialist in Dhaka",
  description: "Book trusted specialists, clinics, and telemedicine in Bangladesh."
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${sourceSans.variable}`}>
      <body className="bg-background text-body">
        {children}
      </body>
    </html>
  );
}
