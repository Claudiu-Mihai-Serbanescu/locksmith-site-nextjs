// src/app/layout.tsx
import "./globals.css";
import NavBar from "@/components/NavBar";
import TopBar from "@/components/TopBar";
import Footer from "@/components/Footer";
import ContactSection from "@/components/ContactSection";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

export const metadata = {
  title: "Neighbourhood Locksmiths",
  icons: { icon: "/favicon.png" },
};
export const viewport = { themeColor: "#0b1b2b" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body className={`${inter.variable} font-sans bg-gradient-to-b from-slate-50 to-white text-slate-900`}>
        <TopBar />
        <NavBar />
        {children}
        <ContactSection cityName="Coventry" />
        <Footer />
      </body>
    </html>
  );
}
