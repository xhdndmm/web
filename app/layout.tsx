import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://xhdndmm.net"),
  title: "喜欢电脑的猫咪的网站",
  description: "喜欢电脑的猫咪的网站 一位科技爱好者的个人主页",
  keywords: [
    "喜欢电脑的猫咪",
    "xhdndmm",
    "MC服务器",
    "科技",
    "博客",
    "个人主页",
    "信息技术",
    "编程",
    "webcat-gui",
    "minecraft-server",
    "mcbackup",
    "webcat",
    "One_File_Search_Engine",
    "linux",
    "123pan",
    "skill-test",
    "gmcs",
    "neko-browser",
  ],
  authors: [{ name: "喜欢电脑的猫咪", url: "https://xhdndmm.net" }],
  creator: "xhdndmm",
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [{ url: "/favicon.ico", sizes: "any" }],
  },
  openGraph: {
    type: "website",
    locale: "zh_CN",
    url: "/",
    siteName: "喜欢电脑的猫咪",
    title: "喜欢电脑的猫咪的网站",
    description: "喜欢电脑的猫咪的网站 一位科技爱好者的个人主页",
  },
  twitter: {
    card: "summary",
    title: "喜欢电脑的猫咪的网站",
    description: "喜欢电脑的猫咪的网站 一位科技爱好者的个人主页",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#07080a",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="zh-CN">
      <body>
        <noscript>You need to enable JavaScript to run this app.</noscript>
        <div className="backdrop" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
