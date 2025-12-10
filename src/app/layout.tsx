import { Inter } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { ThemeToggle } from "@/components/ThemeToggle";
import { ScrollProgress } from "@/components/ScrollProgress";
import { Navigation, CursorFollower } from "@/components/navigation";
import { Analytics } from "@/components/Analytics";
import { metadata as seoMetadata, jsonLd } from "@/lib/seo";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const clash = localFont({ src: "./fonts/ClashDisplay-Variable.woff2", variable: "--font-clash", display: "swap" });

export const metadata = seoMetadata;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://img.icons8.com" />
        <link rel="dns-prefetch" href="https://img.icons8.com" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body className={`${inter.variable} ${clash.variable} antialiased overflow-x-hidden`}>
        <ThemeProvider>
          <ScrollProgress />
          <Navigation />
          <CursorFollower />
          <header className="fixed top-4 right-4 z-40">
            <ThemeToggle />
          </header>
          <main className="overflow-x-hidden">{children}</main>
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
