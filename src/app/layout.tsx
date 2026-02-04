import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ARKES | Archive Market Terminal",
  description:
    "アーカイブ古着・ブランド古着の二次流通価格を可視化するマーケットターミナル",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body className="antialiased bg-gray-50">{children}</body>
    </html>
  );
}
