import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MAMD﻿AT — Power today. Protect tomorrow.",
  description: "Modern solar energy solutions for homes and businesses."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
