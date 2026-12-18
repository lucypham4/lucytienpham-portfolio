import type { Metadata } from "next";
import Script from "next/script";
import { Open_Sans, Roboto_Mono } from "next/font/google";
import "./globals.css";
import Nav from "@/components/Nav";
import ScrollReveal from "@/components/ScrollReveal";
import Footer from "@/components/Footer";

const openSans = Open_Sans({
  variable: "--font-open-sans",
  subsets: ["latin"],
  weight: ["300", "400", "600", "700", "800"],
});

// The ASCII piece is a Roboto Mono specimen, so it is set in the real face.
// Only the flower uses it, so it isn't preloaded on every page; AsciiFlower
// asks for it when it draws.
const robotoMono = Roboto_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400"],
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.lucytienpham.com"),
  title: {
    default: "Lucy Pham Portfolio",
    template: "%s | Lucy Pham Portfolio",
  },
  description:
    "Lucy is a designer bridging the gap between business objectives and user experiences.",
  openGraph: {
    title: "Lucy Pham Portfolio",
    description:
      "Lucy is a designer bridging the gap between business objectives and user experiences.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    // Dark is the default, so the server renders it; the theme script then
    // swaps in a saved choice before React hydrates, so the server markup and
    // the client tree can differ here by design.
    <html
      lang="en"
      data-theme="dark"
      className={`${openSans.variable} ${robotoMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="font-sans min-h-full flex flex-col">
        {/* Runs before first paint so the page never flashes the wrong
            palette. Dark is the default; only an explicit choice moves off it. */}
        <Script id="theme-init" strategy="beforeInteractive">
          {`(function(){try{var s=localStorage.getItem('theme');document.documentElement.dataset.theme=s==='light'?'light':'dark';}catch(e){document.documentElement.dataset.theme='dark';}})();`}
        </Script>
        <Nav />
        <main className="flex-1">{children}</main>
        <Footer />
        <ScrollReveal />
      </body>
    </html>
  );
}
