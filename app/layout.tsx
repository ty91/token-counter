import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import type { ReactNode } from "react";
import Header from "../components/Header";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "Token Counter",
  description: "Minimalist token counter for Anthropic models.",
};

type RootLayoutProps = Readonly<{
  children: ReactNode;
}>;

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${mono.variable} font-sans`}>
      <body className="flex flex-col min-h-screen bg-white dark:bg-zinc-950 text-zinc-950 dark:text-zinc-50">
        <Header />
        <main className="flex-1 w-full max-w-5xl mx-auto px-6 py-12 md:py-16">
          {children}
        </main>
        <footer className="py-8 text-center text-xs text-zinc-400 dark:text-zinc-600 font-medium tracking-widest uppercase">
          Powered by the Anthropic API
        </footer>
      </body>
    </html>
  );
}
