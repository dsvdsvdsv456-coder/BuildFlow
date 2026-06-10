import type { Metadata } from "next";

import "./globals.css";

export const metadata: Metadata = {
  title: "BuildFlow",
  description: "Construction estimation and contractor management in one platform.",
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
