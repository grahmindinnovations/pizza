import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Proper Pizza · Berlin Charlottenburg",
  description:
    "Proper Pizza auf der Wilmersdorfer Straße 159 in Berlin-Charlottenburg. 48-Stunden-Teig, Sesamkruste, Tisch reservieren.",
  icons: {
    icon: "/images/brand/logo.svg",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de" translate="no" suppressHydrationWarning>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
