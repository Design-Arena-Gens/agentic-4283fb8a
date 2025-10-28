import "./globals.css";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { cn } from "@/lib/utils";
import { NavBar } from "@/components/NavBar";
import { Footer } from "@/components/Footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Alex Morgan · Full Stack Developer",
  description:
    "Full stack developer portfolio showcasing modern web apps, technical leadership, and product craftsmanship.",
  metadataBase: new URL("https://agentic-4283fb8a.vercel.app"),
  openGraph: {
    title: "Alex Morgan · Full Stack Developer",
    description:
      "Full stack developer portfolio showcasing modern web apps, technical leadership, and product craftsmanship.",
    url: "https://agentic-4283fb8a.vercel.app",
    siteName: "Alex Morgan Portfolio",
    locale: "en_US",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Alex Morgan · Full Stack Developer",
    description:
      "Full stack developer portfolio showcasing modern web apps, technical leadership, and product craftsmanship."
  }
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={cn(inter.className, "bg-slate-950 text-slate-100 antialiased")}> 
        <NavBar />
        <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-4 pb-24 pt-32 sm:px-6 lg:px-8">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
