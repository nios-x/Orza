import type { Metadata } from "next";
import { GeistMono } from "geist/font/mono";
import { GeistSans } from "geist/font/sans";
import { Instrument_Serif } from "next/font/google";
import { themeScript } from "@/lib/theme";
import "./globals.css";

// Optional accent face: one italic word in a display headline, never body text.
const instrumentSerif = Instrument_Serif({
  weight: "400",
  style: "italic",
  subsets: ["latin"],
  variable: "--font-instrument-serif",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL("https://orza.rwaft.live"),
  title: {
    default: "orza",
    template: "%s · orza",
  },
  description:
    "Monochrome, motion-first React components for Rwaft. Install them with the shadcn CLI, then own the code.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${GeistSans.variable} ${GeistMono.variable} ${instrumentSerif.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-dvh">{children}</body>
    </html>
  );
}
