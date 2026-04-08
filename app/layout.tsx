import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "KheloZone — Book Your Game",
  description: "India's premier sports court booking platform",
  icons: {
    icon: "/logo.png",
    shortcut: "/logo.png",
    apple: "/logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body className="bg-white text-gray-900 transition-colors duration-200 dark:bg-[#0b0f17] dark:text-gray-100">
        {children}
      </body>
    </html>
  );
}
