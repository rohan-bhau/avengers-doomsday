import type { Metadata, Viewport } from "next";
import {
  Barlow_Condensed,
  Cinzel,
  JetBrains_Mono,
  Space_Grotesk,
} from "next/font/google";
import "./globals.css";

const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-display",
  display: "swap",
});

const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-sovereign",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "AVENGERS: DOOMSDAY — Interactive 3D Multiverse Showcase",
  description:
    "Scroll-driven 3D cinematic showcase for Avengers: Doomsday featuring official scenes, Doctor Doom WebGL centerpiece, and the Road to Doomsday timeline.",
};

export const viewport: Viewport = {
  themeColor: "#030507",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>): React.ReactElement {
  return (
    <html
      lang="en"
      className={`${barlowCondensed.variable} ${cinzel.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} dark`}
    >
      <body className="bg-[#030507] text-[#e8eef2] antialiased selection:bg-[#10b981]/30 selection:text-white overflow-x-clip">
        {children}
      </body>
    </html>
  );
}
