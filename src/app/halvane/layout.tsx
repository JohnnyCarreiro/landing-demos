import type { Metadata } from "next";
import { Instrument_Serif } from "next/font/google";

const display = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-hv-display",
});

export const metadata: Metadata = {
  title: "Halvane One — wireless headphones",
  description: "Adaptive noise cancelling, forty hours of battery, 254 grams.",
};

export default function HalvaneLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className={`halvane ${display.variable}`}>{children}</div>;
}
