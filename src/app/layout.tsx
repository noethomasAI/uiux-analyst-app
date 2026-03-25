import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "UI/UX Analyst - Pattern Library for Vibe-Coded Apps",
  description: "Learn UI/UX patterns from top companies. Analyze your app architecture, download code templates, and get AI-ready prompts for Cursor, Bolt, and v0.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
