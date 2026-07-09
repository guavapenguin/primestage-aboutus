import type { NextConfig } from "next";

// 本頁掛載於 https://primestage.live/aboutus 之下。
// 若日後改掛其他路徑,只需改這一行;掛在網域根目錄時請改為空字串 ""。
const BASE_PATH = "/aboutus";

// `npm run export` 會帶入此環境變數,產出可直接上傳 S3 / CloudFront 的純靜態站。
const isStaticExport = process.env.NEXT_OUTPUT === "export";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  basePath: BASE_PATH,
  typescript: { ignoreBuildErrors: true },
  eslint: { ignoreDuringBuilds: true },

  // 靜態匯出沒有 Node 伺服器,next/image 的即時最佳化無法運作。
  ...(isStaticExport ? { output: "export", images: { unoptimized: true } } : {}),
};

export default nextConfig;
