import type { Metadata } from "next";
import { Inter } from "next/font/google"; // Using Inter for a clean modern look
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { clsx } from "clsx";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "Introduction to Linear Regression | MLera",
  description: "A comprehensive interactive guide to Linear Regression.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={clsx(inter.className, "antialiased min-h-screen bg-background text-foreground transition-colors duration-300")}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
