import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "My Christmas Journal",
  description: "A personal Christmas journal and storytelling website.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
