import type { Metadata } from "next";

const siteConfig = {
  name: "Luca Hess",
  title: "Luca Hess - Software Developer & UI/UX Designer",
  description: "Experienced software developer specializing in modern web technologies, React, TypeScript, and creative UI/UX design. View my portfolio and get in touch.",
  url: "https://lucahess.dev",
  image: "/og-image.png",
  locale: "en_US",
  keywords: ["Software Developer", "UI/UX Designer", "React", "TypeScript", "Next.js", "Portfolio", "Web Development"],
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: siteConfig.title, template: `%s | ${siteConfig.name}` },
  description: siteConfig.description,
  keywords: siteConfig.keywords,
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    url: siteConfig.url,
    title: siteConfig.title,
    description: siteConfig.description,
    siteName: siteConfig.name,
    images: [{ url: siteConfig.image, width: 1200, height: 630, alt: siteConfig.title }],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
    images: [siteConfig.image],
  },
  robots: { index: true, follow: true },
  icons: { icon: "/favicon.ico", apple: "/apple-touch-icon.png" },
};

export const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: siteConfig.name,
  url: siteConfig.url,
  image: `${siteConfig.url}${siteConfig.image}`,
  jobTitle: "Software Developer",
  description: siteConfig.description,
  sameAs: [
    "https://github.com/lucahess",
    "https://linkedin.com/in/lucahess",
  ],
  knowsAbout: ["Web Development", "React", "TypeScript", "UI/UX Design", "Next.js"],
};
