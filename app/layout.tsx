import type { Metadata, Viewport } from "next";
import "@fontsource/barlow-condensed/700.css";
import "@fontsource/barlow-semi-condensed/400.css";
import "@fontsource/barlow-semi-condensed/500.css";
import "@fontsource/barlow-semi-condensed/600.css";
import "@fontsource/instrument-serif/400.css";
import "./globals.css";
import "./pages.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Yogeek Shiksha Foundation · School, a meal and a check-up",
  description:
    "We run free centres across India where children learn, eat and see a doctor in one place. Section 8 · 80G · 12A registered.",
};

export const viewport: Viewport = {
  themeColor: "#FF4830",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Nav />
        {children}
        <Footer />
      </body>
    </html>
  );
}
