import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "GuidePath — Post-12th Streams, Courses & Top Colleges in India",
  description:
    "Explore every post-12th stream — Science PCM, PCB, Commerce, Arts, Design, Law, Hotel Management and Architecture. Compare courses, fees and entrance exams, and open the official admission forms of India's leading colleges.",
  keywords: [
    "career counselling India",
    "after 12th courses",
    "top colleges India",
    "CUET colleges",
    "BBA BCom BCA colleges",
    "admission form 2026",
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
      </head>
        <body
          className={`${inter.variable} ${jetbrainsMono.variable} flex min-h-screen flex-col font-sans`}
        >
          <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
