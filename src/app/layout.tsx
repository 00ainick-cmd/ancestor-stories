import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ancestor Stories | A Ken Burns Documentary for Your Family",
  description: "Transform genealogy data into compelling documentary narratives. Discover the real stories of your ancestors.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-parchment">
        {children}
      </body>
    </html>
  );
}
