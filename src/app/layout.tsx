import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "KiberYordam | Raqamli xavfsizlik",
  description:
    "O‘zbek tilida kiberxavfsizlik bo‘yicha sodda va xavfsiz yo‘riqnoma.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="uz">
      <body>{children}</body>
    </html>
  );
}
