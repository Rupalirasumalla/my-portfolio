
import type { Metadata } from "next";
import "./globals.css";
import CursorSpotlight from "@/src/components/ui/CursorSpotlight";

export const metadata: Metadata = {
  title: "Portfolio | AI & Full-Stack Developer",
  description:
    "Personal portfolio showcasing AI, machine learning, creative development and full-stack projects.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
        <CursorSpotlight />
      </body>
    </html>
  );
}
