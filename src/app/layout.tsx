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
  "Zenz World is one studio for software development, Meta and Google Ads, and video production, streaming and editing.";

export const metadata: Metadata = {
  metadataBase: new URL("https://zenzworld.com"),
  title: "Zenz World | Software, Ads and Video",
  description,
  openGraph: {
    title: "Zenz World",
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
