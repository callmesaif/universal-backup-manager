import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Universal Backup Manager",
  description: "Protect, organize, and restore your websites from one workspace."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
