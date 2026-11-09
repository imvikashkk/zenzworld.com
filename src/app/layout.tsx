import type { Metadata } from "next";
import { Archivo, Instrument_Sans } from "next/font/google";
import "./globals.css";

const display = Archivo({
  variable: "--font-display",
  subsets: ["latin"],
  axes: ["wdth"],
});

const body = Instrument_Sans({
  variable: "--font-body",
  subsets: ["latin"],
});

const description =
  "Zenz World provides entertainment and media services: OTT platform operations, film, web series and video production, audio-visual content creation and distribution, broadcasting and online streaming, advertising and media marketing, and content licensing, publishing and entertainment consultancy.";

export const metadata: Metadata = {
  metadataBase: new URL("https://zenzworld.com"),
  title: "Zenz World | Entertainment and Media Services",
  description,
  openGraph: {
    title: "Zenz World | Entertainment and Media Services",
    description,
    siteName: "Zenz World",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} antialiased`}
    >
      <body>{children}</body>
    </html>
  );
}
