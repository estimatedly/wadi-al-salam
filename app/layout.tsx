import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Noto_Naskh_Arabic, Outfit, Source_Serif_4, Tajawal } from "next/font/google";
import Script from "next/script";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const naskh = Noto_Naskh_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-naskh",
  display: "swap",
});

const tajawal = Tajawal({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "700"],
  variable: "--font-tajawal",
  display: "swap",
});

const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-serif",
  display: "swap",
});

const source = Source_Serif_4({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-source",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "وادي السلام | Wadi Al-Salam",
    template: "%s",
  },
  description:
    "A bilingual guide to Wadi Al-Salam, the great cemetery of Najaf.",
  applicationName: "Wadi Al-Salam",
};

export const viewport: Viewport = {
  themeColor: "#164e4b",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="ar"
      dir="rtl"
      suppressHydrationWarning
      className={`${naskh.variable} ${tajawal.variable} ${display.variable} ${source.variable} ${outfit.variable}`}
    >
      <body>
        <Script id="locale-dir" strategy="beforeInteractive">
          {`(function(){try{var p=location.pathname;var en=/\\/en(\\/|$)/.test(p);var el=document.documentElement;el.lang=en?"en":"ar";el.dir=en?"ltr":"rtl";}catch(e){}})();`}
        </Script>
        {children}
      </body>
    </html>
  );
}
