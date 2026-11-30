import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ApiKeysPanel } from "./_components/api-keys-panel";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Talk demos",
  description: "The demos of the talks: Decision Models, Built-in AI in Chrome",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <ApiKeysPanel />
        {children}
      </body>
    </html>
  );
}
