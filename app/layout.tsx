import type { Metadata } from "next";
import "./globals.css";
import { Header } from "../components/header";
import { Footer } from "../components/footer";

const title = "Churchill Nnanna | Frontend & Full-Stack Software Engineer";
const description = "Software Engineer with 2+ years of experience building responsive web applications, e-commerce experiences, dashboards, and API-driven products with React, Next.js, TypeScript, and Node.js.";

export const metadata: Metadata = {
  metadataBase: new URL("https://churchillnnanna.vercel.app"),
  title,
  description,
  keywords: ["Churchill Nnanna", "Software Engineer", "Frontend Developer", "React", "Next.js", "TypeScript", "Node.js"],
  authors: [{ name: "Churchill Nnanna" }],
  openGraph: {
    type: "website",
    title,
    description,
    siteName: "Churchill Nnanna Portfolio",
    images: ["/assets/images/hero.webp"],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/assets/images/hero.webp"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body><Header />{children}<Footer /></body></html>; }
