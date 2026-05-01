import type { Metadata } from "next";
import { Noto_Sans_JP, DM_Serif_Display, DM_Sans } from "next/font/google";
import "./globals.css";

const notoSansJP = Noto_Sans_JP({
  variable: "--font-noto",
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
});

const dmSerif = DM_Serif_Display({
  variable: "--font-dm-serif",
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  title: "EMO — 感情が、通貨になる。",
  description: "リアル店舗の接客者にチップを贈るWebサービス",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" className={`${notoSansJP.variable} ${dmSerif.variable} ${dmSans.variable} h-full`}>
      <body className="min-h-full antialiased bg-[#FAFAF8] text-[#1C1814]" style={{ fontFamily: "var(--font-noto), sans-serif" }}>{children}</body>
    </html>
  );
}
