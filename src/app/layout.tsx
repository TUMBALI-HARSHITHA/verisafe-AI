import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Veritas AI - Premium Fake News Detection",
  description: "Advanced multi-modal fake news detection engine powered by OpenAI, LangChain, and LlamaIndex. Analyze text, images, and audio with 85%+ accuracy.",
  keywords: ["fake news", "ai detection", "fact check", "veritas", "misinformation"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
      </head>
      <body className={`${inter.className} bg-stone-950 text-white min-h-screen selection:bg-indigo-500/30`}>
        <div className="fixed inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-900/20 via-stone-950 to-stone-950"></div>
        {children}
      </body>
    </html>
  );
}
