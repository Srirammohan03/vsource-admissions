import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

import type { Metadata } from "next";
import "./globals.out.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import AppClientShell from "@/components/AppClientShell";

export const metadata: Metadata = {
  title: "VSource Admissions Consultants Pvt Ltd",
  description: "Prefix Your Name With Doctor — MBBS Abroad Guidance & Admissions",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main>{children}</main>
        <AppClientShell />
        <Footer />
      </body>
    </html>
  );
}
