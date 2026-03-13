import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Hivemind - Crypto Marketing Intelligence",
  description:
    "Your 24/7 on-demand crypto marketing partner. Trained on $5M+ of DAO output — GTM playbooks, growth frameworks, case studies, and insights.",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased min-h-screen">{children}</body>
    </html>
  );
}
