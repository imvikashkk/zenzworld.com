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
  "Zenz World provides software development and programming, advertising and digital marketing, web portals, streaming and media platforms, and video, web series and digital content creation.";

export const metadata: Metadata = {
  metadataBase: new URL("https://zenzworld.com"),
  title: "Zenz World | Digital Media, Content and Technology",
  description,
  openGraph: {
    title: "Zenz World | Digital Media, Content and Technology",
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
