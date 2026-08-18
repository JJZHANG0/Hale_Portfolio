import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

const siteOrigin = process.env.NEXT_PUBLIC_SITE_ORIGIN ?? "http://localhost:3000";
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const siteBase = new URL(`${basePath}/`, siteOrigin);
const faviconUrl = new URL(`${basePath}/favicon.svg`, siteOrigin);
const socialImageUrl = new URL(`${basePath}/og.png`, siteOrigin);

export const metadata: Metadata = {
  metadataBase: siteBase,
  title: { default: "[学生姓名] — Creative Designer & AIGC Visual Storyteller", template: "%s — [学生姓名]" },
  description: "A portfolio across brand thinking, moving image and controlled AIGC workflows.",
  icons: { icon: faviconUrl, shortcut: faviconUrl },
  openGraph: {
    title: "Creative Designer & AIGC Visual Storyteller",
    description: "Selected work across brand, motion and generative visual storytelling.",
    type: "website",
    images: [{ url: socialImageUrl, width: 1200, height: 630, alt: "Creative Designer and AIGC Visual Storyteller — Selected Work 2026" }],
  },
  twitter: { card: "summary_large_image", images: [socialImageUrl] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>{children}</body>
    </html>
  );
}
