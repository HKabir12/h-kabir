import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Humaon Kabir | Full-Stack Engineer",
  description: "Portfolio of Humaon Kabir - Full-Stack Engineer & Growth Specialist at NexovateLabs.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${inter.className} ${geistSans.variable} ${geistMono.variable} bg-background text-foreground antialiased selection:bg-indigo-500/30`}
      >
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}