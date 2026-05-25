import type { Metadata } from "next";
import { DM_Sans, Instrument_Serif } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
});

const instrumentSerif = Instrument_Serif({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-instrument-serif",
});

export const metadata: Metadata = {
  title: "PickedUp — AI Voice Agent for Real Estate Teams",
  description:
    "Answer every lead call in under 15 seconds. Qualify leads, book appointments, and sync to your CRM — 24/7.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${dmSans.variable} ${instrumentSerif.variable} min-h-screen overflow-x-hidden bg-background font-sans text-foreground antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
