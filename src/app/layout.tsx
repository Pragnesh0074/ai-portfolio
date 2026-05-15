import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Fullstack AI/ML Developer Portfolio | Modern 3D Experience",
  description: "Portfolio of a Fullstack AI/ML Developer specializing in LLMs, RAG, and AI Agents.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
