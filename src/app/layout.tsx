import "./globals.css";
import type { Metadata } from "next";
import { Toaster } from "react-hot-toast";

export const metadata: Metadata = {
  title: "احراز هویت ساده | Next.js + TS + SCSS Modules",
  description: "نمونه احراز هویت با کوکی، Zod و Middleware",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fa" dir="rtl">
      <body>
        <Toaster position="top-center" />
        {children}
      </body>
    </html>
  );
}
