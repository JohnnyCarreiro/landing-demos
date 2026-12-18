import type { Metadata } from "next";
import { Bricolage_Grotesque, Instrument_Sans } from "next/font/google";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-ll-display",
});
const body = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-ll-body",
});

export const metadata: Metadata = {
  title: "Ledgerloom — bookkeeping that reconciles itself",
  description:
    "Ledgerloom matches your bank feed, invoices and receipts overnight, so your books already balance.",
};

export default function LedgerloomLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className={`ledgerloom ${display.variable} ${body.variable}`}>
      {children}
    </div>
  );
}
