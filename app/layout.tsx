import type { Metadata } from "next";
import { Playfair_Display, Manrope, JetBrains_Mono, Oswald } from "next/font/google";
import "./globals.css";
import { SITE_URL } from "./site";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  weight: ["400", "500"],
  style: ["normal", "italic"],
});

const oswald = Oswald({
  subsets: ["latin"],
  variable: "--font-oswald",
  weight: ["500", "600", "700"],
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  weight: ["300", "400", "500", "600"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Atlantis Group Ahmedabad | Real Estate Developer Since 1989",
    template: "%s | Atlantis Group",
  },
  description:
    "Atlantis Group is an Ahmedabad real estate developer since 1989: The Skylon, The Edge, Raspan Arcade, Atlantis Industrial Park, Shaligram Homes and Satvat Residency. Commercial offices, shops, industrial plots and homes.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "Atlantis Group",
    locale: "en_IN",
    url: "/",
    title: "Atlantis Group Ahmedabad | Real Estate Developer Since 1989",
    description:
      "Commercial offices, shops, industrial plots and homes across Ahmedabad, built by Atlantis Group since 1989.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${playfair.variable} ${manrope.variable} ${jetbrainsMono.variable} ${oswald.variable} font-body`}
      >
        {/* Phones show the desktop layout scaled down: lay the page out 1280px wide and let the
            browser zoom it to fit. Next.js always emits initial-scale=1 (which would open zoomed
            in), so every viewport tag is rewritten here and kept that way if Next re-adds one. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){var C="width=1280";function f(){var m=document.querySelectorAll('meta[name="viewport"]');for(var i=0;i<m.length;i++)if(m[i].getAttribute("content")!==C)m[i].setAttribute("content",C)}f();new MutationObserver(f).observe(document.documentElement,{subtree:true,childList:true,attributes:true,attributeFilter:["content"]})})()`,
          }}
        />
        {children}
      </body>
    </html>
  );
}
