import type { Metadata } from "next";
import { NavigationHeader } from "@/components/NavigationHeader";
import "./globals.css";

export const metadata: Metadata = {
  title: "RocketReads – AI-Powered Reading Adventures",
  description:
    "A playful, mobile-first reading platform for young learners. Powered by AI, designed for joy.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Nunito:wght@400;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen flex flex-col">
        <NavigationHeader />
        <main className="flex-1">{children}</main>
      </body>
    </html>
  );
}
