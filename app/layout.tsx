import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nudge Lite — A second thought before every checkout.",
  description:
    "A free browser extension that shows you what you're really spending, right before you check out.",
  openGraph: {
    title: "Nudge Lite — A second thought before every checkout.",
    description:
      "A free browser extension that shows you what you're really spending, right before you check out.",
    images: ["/og.png"],
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#09090b",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-zinc-950 text-zinc-100 antialiased">{children}</body>
    </html>
  );
}
