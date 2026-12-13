import type { Metadata } from "next";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import "@fontsource/plus-jakarta-sans/600.css";
import "@fontsource/plus-jakarta-sans/700.css";
import "@fontsource/plus-jakarta-sans/800.css";
import "@fontsource/playfair-display/600.css";
import "@fontsource/playfair-display/700.css";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";

export const metadata: Metadata = {
  title: "BIMIT | Bhubaneswar Institute of Management and Information Technology",
  description:
    "AICTE Approved & BPUT Affiliated Management Institute in Bhubaneswar (Est. 1995, JEE Code: BIM). Value-based MBA education blending leadership, IT systems, and holistic character.",
  keywords: [
    "BIMIT",
    "Bhubaneswar Institute of Management and Information Technology",
    "MBA Bhubaneswar",
    "BPUT MBA",
    "OJEE MBA BIM",
    "Management Institute Odisha",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased bg-slate-50 text-slate-900 selection:bg-amber-400/30 selection:text-slate-950">
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
