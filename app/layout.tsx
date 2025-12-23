// app/layout.tsx
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Chòn Café | Specialty Coffee",
  description: "Không gian ấm cúng, cà phê rang tươi mỗi ngày. Mở cửa 06:00 - 22:00.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi">
      <body>{children}</body>
    </html>
  );
}