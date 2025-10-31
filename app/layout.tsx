import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { SmoothScroll } from "@/components/SmoothScroll";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { ScrollProgress } from "@/components/ui/ScrollProgress";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const spaceGrotesk = Space_Grotesk({ 
  subsets: ["latin"], 
  variable: "--font-space-grotesk" 
});

export const metadata: Metadata = {
  title: "TechVerz Digital Agency | Transform Your Brand's Digital Presence",
  description: "Full-service digital marketing agency specializing in photo editing, video editing, reels creation, social media management, ad campaigns, and SEO marketing.",
  keywords: ["digital marketing", "photo editing", "video editing", "social media management", "SEO", "ad campaigns", "reels creation"],
  authors: [{ name: "TechVerz Digital Agency" }],
  openGraph: {
    title: "TechVerz Digital Agency | Transform Your Brand's Digital Presence",
    description: "Full-service digital marketing agency specializing in photo editing, video editing, reels creation, social media management, ad campaigns, and SEO marketing.",
    type: "website",
    locale: "en_US",
    siteName: "TechVerz Digital Agency",
  },
  twitter: {
    card: "summary_large_image",
    title: "TechVerz Digital Agency | Transform Your Brand's Digital Presence",
    description: "Full-service digital marketing agency",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body className="font-sans antialiased bg-background">
        <CustomCursor />
        <ScrollProgress />
        <SmoothScroll>
          <Navigation />
          <main className="min-h-screen">
            {children}
          </main>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}

