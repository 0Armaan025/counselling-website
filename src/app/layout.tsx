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
          <span className="cursor-dot" aria-hidden="true"></span>
          <span className="cursor-outline" aria-hidden="true"></span>
          <script
            dangerouslySetInnerHTML={{
              __html: `
                (function(){
                  const dot = document.querySelector('.cursor-dot');
                  const outline = document.querySelector('.cursor-outline');
                  if (!dot || !outline) return;
                  let mouseX = 0, mouseY = 0;
                  let dotX = 0, dotY = 0;
                  let outlineX = 0, outlineY = 0;
                  document.addEventListener('mousemove', (e) => {
                    mouseX = e.clientX;
                    mouseY = e.clientY;
                  });
                  const animate = () => {
                    const distX = mouseX - dotX;
                    const distY = mouseY - dotY;
                    dotX += distX * 0.35;
                    dotY += distY * 0.35;
                    outlineX += (mouseX - outlineX) * 0.18;
                    outlineY += (mouseY - outlineY) * 0.18;
                    dot.style.transform = \`translate(\${dotX}px, \${dotY}px)\`;
                    outline.style.transform = \`translate(\${outlineX}px, \${outlineY}px)\`;
                    requestAnimationFrame(animate);
                  };
                  requestAnimationFrame(animate);
                })();
              `,
            }}
          />
          <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
