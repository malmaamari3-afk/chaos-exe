import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CHAOS.EXE — Enter the unknown",
  description: "A strange corner of the internet. Explore cases, games, and hidden files."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}