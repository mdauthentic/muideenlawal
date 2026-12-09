import type { Metadata } from "next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SiteFooter, SiteHeader } from "@/components/site/chrome";

export const metadata: Metadata = {
  title: { default: "Muideen Lawal", template: "%s — Muideen Lawal" },
  description:
    "Muideen Lawal — software engineer in Paris building quantum control stacks, data acquisition engines, HPC–QPU integration and query engines.",
};

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  weight: ["500", "600"],
});

/** Applies a saved light theme before first paint so it never flashes dark. */
const themeInitScript = `try{if(localStorage.getItem("theme")==="light")document.documentElement.dataset.theme="light"}catch(e){}`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geist.variable} ${geistMono.variable} scheme-dark light:scheme-light`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="bg-stone-800 font-sans text-sm leading-relaxed text-stone-100 antialiased transition-colors duration-400 selection:bg-stone-100 selection:text-stone-800 light:bg-stone-100 light:text-stone-900 light:selection:bg-stone-900 light:selection:text-stone-100">
        <div className="flex min-h-dvh max-w-222 flex-col gap-14 px-6 py-10 sm:gap-18 sm:p-16">
          <SiteHeader />
          {children}
          <SiteFooter />
        </div>
        <SpeedInsights />
      </body>
    </html>
  );
}
