import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BuildOS — Công Cụ Kỷ Luật Của Bạn",
  description: "Nền tảng năng suất và trách nhiệm AI cho người Việt đang xây dựng thu nhập online.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="antialiased bg-[#0a0a0f] text-slate-100">{children}</body>
    </html>
  );
}
