import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/navbar";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Personal Portfolio",
  description: "A personal portfolio for the things I’m learning, creating, and enjoying.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${poppins.variable} min-h-screen bg-background font-sans text-foreground`}>
        <Navbar />
        <main className="mx-auto w-full max-w-4xl px-5 py-8 sm:px-8 sm:py-10">
          {children}
        </main>
      </body>
    </html>
  );
}
