import type { Metadata } from "next";
import localFont from "next/font/local";
import { origin } from "../lib/site";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { Contact } from "./components/Contact";
import { Theme } from "./components/ThemeToggle";
import "./globals.css";
import "./studio.css";

const manrope = localFont({
  src: "./manrope.woff2",
  weight: "200 800",
  variable: "--font-sans",
  display: "swap",
});
export const metadata: Metadata = {
  metadataBase: new URL(origin),
  icons: { icon: "/icon.svg", apple: "/images/velu-mark.png" },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={manrope.variable} suppressHydrationWarning>
      <body id="top">
        <Theme>
          <a className="skip" href="#main-content">
            Skip to content
          </a>
          <Navbar />
          <main id="main-content" tabIndex={-1}>
            {children}
            <Contact />
          </main>
          <Footer />
        </Theme>
      </body>
    </html>
  );
}
