import type { Metadata } from "next";
import "./globals.css";

const SITE_URL = "https://primestage.live";
// 本頁的正式網址;需與 next.config.ts 的 basePath 一致。
const PAGE_PATH = "/aboutus";
const TITLE = "關於與星共舞｜輕知識直播互動平台";
const DESCRIPTION =
  "與星共舞 Prime Stage — 輕知識直播互動平台。三大核心直播體驗，讓知識與陪伴更有感。Every interaction moves you forward.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: PAGE_PATH,
  },
  openGraph: {
    type: "website",
    url: `${SITE_URL}${PAGE_PATH}`,
    siteName: "與星共舞 Prime Stage",
    title: TITLE,
    description: DESCRIPTION,
    locale: "zh_TW",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-Hant">
      <body>{children}</body>
    </html>
  );
}
