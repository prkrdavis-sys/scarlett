import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "scarlett - your ai bestie for life's messy moments",
  description: "it's not therapy. it's just scarlett. your wise, witty ai built to help you explore your thoughts, emotions, and behaviors.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
